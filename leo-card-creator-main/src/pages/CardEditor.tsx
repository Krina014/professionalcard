import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { CardPreview } from "@/components/CardPreview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  Upload, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Calendar, 
  Globe, 
  Briefcase,
  Plus,
  Trash2,
  ArrowLeft,
  Share2,
  Eye
} from "lucide-react";
import { motion } from "framer-motion";

const platformOptions = [
  { name: "LinkedIn", icon: Linkedin, key: "linkedin" },
  { name: "Twitter", icon: Twitter, key: "twitter" },
  { name: "Instagram", icon: Instagram, key: "instagram" },
  { name: "Calendly", icon: Calendar, key: "calendly" },
  { name: "Portfolio", icon: Briefcase, key: "portfolio" },
  { name: "Website", icon: Globe, key: "website" },
];

export default function CardEditor() {
  const { id } = useParams();
  const isNew = id === "new";

  const [cardData, setCardData] = useState({
    fullName: isNew ? "" : "John Doe",
    jobTitle: isNew ? "" : "Senior Product Manager",
    company: isNew ? "" : "Stripe",
    email: isNew ? "" : "john.doe@stripe.com",
    phone: isNew ? "" : "+1 (555) 123-4567",
    location: isNew ? "" : "San Francisco, CA",
    bio: isNew ? "" : "I help teams build products that customers love. With 8+ years in product management, I specialize in fintech solutions, user experience design, and scaling growth initiatives. Alw...",
    profilePhoto: isNew ? "" : "/api/placeholder/80/80",
    links: isNew ? [] : [
      { platform: "linkedin", url: "https://linkedin.com/in/johndoe", icon: Linkedin },
      { platform: "twitter", url: "https://twitter.com/johndoe", icon: Twitter },
      { platform: "website", url: "https://johndoe.com", icon: Globe },
    ]
  });

  const [bioLength, setBioLength] = useState(cardData.bio.length);
  const maxBioLength = 500;
  const [activeTab, setActiveTab] = useState<'build' | 'train' | 'improve'>('build');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (field: string, value: string) => {
    setCardData(prev => ({
      ...prev,
      [field]: value
    }));

    if (field === "bio") {
      setBioLength(value.length);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      
      // Check file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size should be less than 5MB');
        return;
      }
      
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setCardData(prev => ({
          ...prev,
          profilePhoto: reader.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };
  
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const addPlatformLink = (platform: string) => {
    const platformData = platformOptions.find(p => p.key === platform);
    if (platformData && !cardData.links.find(l => l.platform === platform)) {
      setCardData(prev => ({
        ...prev,
        links: [...prev.links, { platform, url: "", icon: platformData.icon }]
      }));
    }
  };

  const updateLinkUrl = (platform: string, url: string) => {
    setCardData(prev => ({
      ...prev,
      links: prev.links.map(link => 
        link.platform === platform ? { ...link, url } : link
      )
    }));
  };

  const removeLink = (platform: string) => {
    setCardData(prev => ({
      ...prev,
      links: prev.links.filter(link => link.platform !== platform)
    }));
  };

  return (
    <Layout title="" subtitle="">
      {/* Full-width Header */}
      <div className="w-full border-b border-border bg-background">
        <div className="container mx-auto px-6">
          {/* Top Row */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-bold text-text-heading">Professional Card</h1>
                <p className="text-sm text-text-secondary">Design your stunning business card</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Eye className="h-4 w-4" />
                Preview
              </Button>
              <div className="flex items-center gap-2 ml-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-text-secondary">AI Chat Active</span>
              </div>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="flex border-b border-border -mb-px">
            <button className="px-4 py-2 text-sm font-medium text-primary border-b-2 border-primary">
              Build
            </button>
            <button className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-heading">
              Train
            </button>
            <button className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-heading">
              Improve
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area with Two Columns */}
      <div className="flex flex-col lg:flex-row h-[calc(100%-72px)]">
        {/* Left Panel - Form */}
        <div className="w-full lg:w-1/3 p-6 overflow-auto">

          {/* Tabs */}
          <Tabs defaultValue="about" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="design">Design</TabsTrigger>
              <TabsTrigger value="contact">Contact Capture</TabsTrigger>
              <TabsTrigger value="share">Share</TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="space-y-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Personal Information</CardTitle>
                  <p className="text-sm text-text-secondary">Essential details that will appear on your card</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName" className="text-sm font-medium">Full Name *</Label>
                      <Input
                        id="fullName"
                        value={cardData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        placeholder="Taylor Morgan"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="jobTitle" className="text-sm font-medium">Job Title *</Label>
                      <Input
                        id="jobTitle"
                        value={cardData.jobTitle}
                        onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                        placeholder="Senior Product Manager"
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="company" className="text-sm font-medium">Company</Label>
                    <Input
                      id="company"
                      value={cardData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      placeholder="TechCorp Inc."
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={cardData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="taylor.morgan@company.com"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium">Phone</Label>
                      <Input
                        id="phone"
                        value={cardData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="Your phone number"
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="bio" className="text-sm font-medium">Bio</Label>
                    <Textarea
                      id="bio"
                      value={cardData.bio}
                      onChange={(e) => handleInputChange("bio", e.target.value)}
                      placeholder="Passionate about creating innovative digital solutions and building meaningful connections in the tech industry."
                      className="mt-1 min-h-[100px]"
                      maxLength={maxBioLength}
                    />
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-text-secondary">
                        {bioLength}/{maxBioLength} characters
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Profile Photo */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Profile Photo</CardTitle>
                  <p className="text-sm text-text-secondary">A professional photo makes your card more memorable</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-6">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={cardData.profilePhoto} alt={cardData.fullName} />
                      <AvatarFallback className="bg-muted text-lg font-semibold">
                        {cardData.fullName.split(' ').map(n => n[0]).join('').toUpperCase() || "JD"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-2">
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                      />
                      <Button 
                        type="button"
                        variant="outline" 
                        className="gap-2"
                        onClick={triggerFileInput}
                      >
                        <Upload className="h-4 w-4" />
                        {cardData.profilePhoto ? 'Change photo' : 'Upload your photo'}
                      </Button>
                      <p className="text-xs text-text-secondary">
                        Drag & drop or click to browse
                      </p>
                      <p className="text-xs text-text-secondary">
                        Recommended: Square format (1:1) at least 200x200px. Max file size: 5MB
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Your Links */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Your Links</CardTitle>
                  <p className="text-sm text-text-secondary">Add links to your profiles and tools</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Popular Platforms */}
                  <div>
                    <h4 className="font-medium text-sm mb-3">Popular Platforms</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {platformOptions.map((platform) => {
                        const isAdded = cardData.links.some(link => link.platform === platform.key);
                        return (
                          <motion.button
                            key={platform.key}
                            onClick={() => addPlatformLink(platform.key)}
                            disabled={isAdded}
                            className={`flex items-center gap-2 p-3 border rounded-lg transition-colors ${
                              isAdded 
                                ? "border-primary bg-accent text-primary cursor-not-allowed" 
                                : "border-border hover:border-primary hover:bg-accent cursor-pointer"
                            }`}
                            whileHover={!isAdded ? { scale: 1.02 } : {}}
                            whileTap={!isAdded ? { scale: 0.98 } : {}}
                          >
                            <platform.icon className="h-4 w-4" />
                            <span className="text-sm font-medium">{platform.name}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Added Links */}
                  {cardData.links.length > 0 && (
                    <div>
                      <h4 className="font-medium text-sm mb-3">Your Links</h4>
                      <div className="space-y-3">
                        {cardData.links.map((link, index) => {
                          const platformData = platformOptions.find(p => p.key === link.platform);
                          return (
                            <motion.div 
                              key={link.platform}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.2, delay: index * 0.1 }}
                              className="flex items-center gap-3 p-3 border border-border rounded-lg"
                            >
                              {platformData && <platformData.icon className="h-4 w-4 text-text-secondary" />}
                              <span className="text-sm font-medium min-w-[80px]">{platformData?.name}</span>
                              <Input
                                value={link.url}
                                onChange={(e) => updateLinkUrl(link.platform, e.target.value)}
                                placeholder="Enter URL..."
                                className="flex-1"
                              />
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeLink(link.platform)}
                                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Add Custom Link */}
                  <Button variant="outline" className="w-full gap-2">
                    <Plus className="h-4 w-4" />
                    Add Link
                  </Button>

                  {/* No Links State */}
                  {cardData.links.length === 0 && (
                    <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
                      <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                        <Globe className="h-6 w-6 text-text-secondary" />
                      </div>
                      <p className="text-sm text-text-secondary mb-2">No links added yet</p>
                      <p className="text-xs text-text-secondary">
                        Choose popular platforms above to get started
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="design">
              <Card>
                <CardHeader>
                  <CardTitle>Design</CardTitle>
                  <p className="text-sm text-text-secondary">Customize the look and feel of your card</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text-secondary">Design options coming soon...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="contact">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Capture</CardTitle>
                  <p className="text-sm text-text-secondary">Configure how contacts are collected</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text-secondary">Contact capture options coming soon...</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="share">
              <Card>
                <CardHeader>
                  <CardTitle>Share</CardTitle>
                  <p className="text-sm text-text-secondary">Share your card with others</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text-secondary">Sharing options coming soon...</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Live Preview */}
        <div className="w-full lg:w-2/3 bg-muted/30 p-6 border-l border-border flex flex-col">
          {/* Header Section */}
          <div className="w-full mb-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-text-secondary">Card Preview</h3>
              <div className="flex items-center gap-1 bg-muted rounded-full p-0.5">
                <Button variant="default" size="sm" className="h-7 px-3 rounded-full text-xs font-medium bg-primary hover:bg-primary/90">Mobile</Button>
                <Button variant="ghost" size="sm" className="h-7 px-3 rounded-full text-xs font-medium">Desktop</Button>
                <Button variant="ghost" size="sm" className="h-7 px-3 rounded-full text-xs font-medium">QR Code</Button>
              </div>
            </div>
          </div>
          
          {/* White Background Container */}
          <div className="flex-1 bg-white rounded-2xl p-8 shadow-sm border border-border flex justify-center pt-3">
            {/* Centered Preview */}
            <div className="w-full max-w-xs">
              <CardPreview data={cardData} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}