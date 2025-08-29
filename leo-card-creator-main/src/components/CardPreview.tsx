import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Building2, MapPin, Sparkles, Share2, Download, Linkedin, Twitter, Instagram, Calendar, Globe, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

interface CardPreviewProps {
  data: {
    fullName: string;
    jobTitle: string;
    company: string;
    email: string;
    phone: string;
    location: string;
    bio: string;
    profilePhoto?: string;
    links: Array<{
      platform: string;
      url: string;
      icon: any;
    }>;
  };
}

const platformIcons = {
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  calendly: Calendar,
  portfolio: Briefcase,
  website: Globe,
};

export function CardPreview({ data }: CardPreviewProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const handleLinkClick = (url: string) => {
    if (url) {
      window.open(url, '_blank');
    }
  };

  return (
    <div className="relative w-full max-w-[320px] mx-auto">
      {/* iPhone Frame */}
      <div className="relative bg-black rounded-[40px] p-2.5 shadow-2xl border-black">
        {/* Dynamic Island */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-b-xl z-10"></div>
        {/* Screen */}
        <div className="relative bg-gray-100 rounded-[32px] overflow-hidden w-full aspect-[9/19.5]">
          {/* Actual Card Content */}
          <motion.div 
            className="h-full overflow-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="min-h-full bg-white p-6 flex flex-col">
              <div className="flex-1">
              {/* Header */}
              <div className="text-center mb-6">
                <div className="relative inline-block mb-4">
                  <Avatar className="w-20 h-20 border-2 border-primary">
                    <AvatarImage src={data.profilePhoto} alt={data.fullName} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
                      {getInitials(data.fullName || "JD")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-primary rounded-full border-2 border-background" />
          </div>
        </div>

        <h2 className="text-lg font-bold text-text-heading mb-1">
          {data.fullName || "John Doe"}
        </h2>
        
        {data.jobTitle && (
          <p className="text-sm text-primary font-medium mb-2">
            {data.jobTitle}
          </p>
        )}

        <div className="flex items-center justify-center gap-4 text-xs text-text-secondary">
          {data.company && (
            <div className="flex items-center gap-1">
              <Building2 className="h-3 w-3" />
              <span>{data.company}</span>
            </div>
          )}
          {data.location && (
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>{data.location}</span>
            </div>
          )}
        </div>
      </div>

      {/* Bio */}
      {data.bio && (
        <p className="text-sm text-text-body text-center mb-6 leading-relaxed line-clamp-3">
          {data.bio}
        </p>
      )}

              </div>
              
              {/* Action Buttons - Pushed to bottom */}
              <div className="space-y-3 mb-4">
                <Button className="w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-lg gap-2">
                  <Sparkles className="h-4 w-4" />
                  Ask AI
                </Button>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Download className="h-4 w-4" />
                    Save
                  </Button>
                </div>
              </div>
              
              {/* Social Links - At the very bottom */}
              <div className="pt-4 border-t border-border">
                <div className="flex justify-center gap-3">
                  {data.links && data.links.slice(0, 6).map((link, index) => {
                    const IconComponent = platformIcons[link.platform as keyof typeof platformIcons] || Globe;
                    return (
                      <button
                        key={index}
                        onClick={() => handleLinkClick(link.url)}
                        className="w-8 h-8 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center"
                      >
                        <IconComponent className="h-4 w-4" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}