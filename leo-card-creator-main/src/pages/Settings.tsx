import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { 
  Settings as SettingsIcon, 
  User, 
  CreditCard, 
  Share2, 
  Bell, 
  Shield,
  Upload,
  Save,
  TrendingUp,
  Users,
  BarChart3
} from "lucide-react";

export default function Settings() {
  const [profile, setProfile] = useState({
    firstName: "Taylor",
    lastName: "Morgan", 
    email: "taylor.morgan@creative-studio.co",
    currentEmail: "Current email (read-only)",
    avatar: "/api/placeholder/80/80"
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyReports: true,
    contactAlerts: true
  });

  const handleProfileChange = (field: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNotificationChange = (field: string, value: boolean) => {
    setNotifications(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Layout 
      title="Settings" 
      subtitle="Manage your profile, billing, notifications, and security preferences"
    >
      <div className="p-6">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <SettingsIcon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-heading">Settings</h1>
              <p className="text-text-secondary">Manage your profile, billing, notifications, and security preferences</p>
            </div>
          </div>
        </div>

        {/* Settings Tabs */}
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="billing" className="gap-2">
              <CreditCard className="h-4 w-4" />
              Billing & Subscription
            </TabsTrigger>
            <TabsTrigger value="affiliate" className="gap-2">
              <Share2 className="h-4 w-4" />
              Affiliate Program
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="h-4 w-4" />
              Login & Security
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar Section */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Avatar</Label>
                  <div className="flex items-center gap-6">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={profile.avatar} alt="Profile" />
                      <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
                        {profile.firstName[0]}{profile.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-2">
                      <Button variant="outline" className="gap-2">
                        <Upload className="h-4 w-4" />
                        Upload new photo
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                        Remove
                      </Button>
                      <p className="text-xs text-text-secondary">Current photo (80px circle)</p>
                    </div>
                  </div>
                </div>

                {/* Display Name */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Display Name</Label>
                  <p className="text-xs text-text-secondary mb-3">How it appears on cards</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="text-sm">First name</Label>
                      <Input
                        id="firstName"
                        value={profile.firstName}
                        onChange={(e) => handleProfileChange("firstName", e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-sm">Last name</Label>
                      <Input
                        id="lastName"
                        value={profile.lastName}
                        onChange={(e) => handleProfileChange("lastName", e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                  <Input
                    id="email"
                    value={profile.email}
                    onChange={(e) => handleProfileChange("email", e.target.value)}
                    className="mt-1"
                  />
                  <p className="text-xs text-text-secondary mt-1">Current email (read-only)</p>
                </div>

                <Button className="gap-2">
                  <Save className="h-4 w-4" />
                  Save Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing">
            <div className="space-y-6">
              {/* Current Plan */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg font-semibold">Billing & Subscription</CardTitle>
                  <div className="text-sm text-text-secondary">Preview Nudges: OFF</div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-text-heading">Current Plan</h3>
                      <h2 className="text-3xl font-bold text-text-heading mt-2">Starter</h2>
                    </div>
                    <Button className="gap-2">
                      Upgrade Plan →
                    </Button>
                  </div>

                  <div className="grid grid-cols-4 gap-6 py-4">
                    <div>
                      <h4 className="text-sm font-medium text-text-secondary mb-1">AI Credits</h4>
                      <div className="text-2xl font-bold text-text-heading">234</div>
                      <div className="text-xs text-text-secondary">/ 1,000</div>
                      <div className="text-xs text-text-secondary">-23 conversations</div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-text-secondary mb-1">Active Cards</h4>
                      <div className="text-2xl font-bold text-text-heading">2</div>
                      <div className="text-xs text-text-secondary">/ month</div>
                      <div className="text-xs text-text-secondary">0 views/month</div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-text-secondary mb-1">Contacts</h4>
                      <div className="text-2xl font-bold text-text-heading">15</div>
                      <div className="text-xs text-text-secondary">/ limit</div>
                      <div className="text-xs text-text-secondary">Storage limit</div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-text-secondary mb-1">AI Training</h4>
                      <div className="text-2xl font-bold text-text-heading">0</div>
                      <div className="text-xs text-text-secondary">/month</div>
                      <div className="text-xs text-text-secondary">Documents + Q URLs</div>
                    </div>
                  </div>

                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4 text-text-secondary" />
                      <span className="text-sm font-medium text-text-heading">Next billing date</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">2024-02-15</span>
                      <div className="text-right">
                        <div className="text-lg font-bold text-text-heading">$0</div>
                        <div className="text-xs text-text-secondary">Auto-renewal</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Available Plans */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">Available Plans</CardTitle>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-green-600 font-medium">Save up to 30% with annual billing</span>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Monthly</span>
                      <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">Save 30% ANNUAL</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-6">
                    {/* Executive Plan */}
                    <div className="border border-border rounded-xl p-6 text-center">
                      <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <CreditCard className="h-4 w-4" />
                      </div>
                      <h3 className="text-lg font-bold text-text-heading mb-2">Executive</h3>
                      <div className="text-xl font-bold text-primary mb-4">Contact Us</div>
                      <p className="text-sm text-text-secondary mb-4">Scale without limits</p>
                      <div className="space-y-2 text-left text-sm mb-6">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>Unlimited monthly views</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>Unlimited active cards</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>Unlimited contacts storage</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>5,000 AI credits/month (~500</span>
                        </div>
                      </div>
                    </div>

                    {/* Professional Plan */}
                    <div className="border-2 border-primary rounded-xl p-6 text-center relative">
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-medium">Most Popular</span>
                      </div>
                      <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <User className="h-4 w-4" />
                      </div>
                      <h3 className="text-lg font-bold text-text-heading mb-2">Professional</h3>
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <span className="text-2xl font-bold text-text-heading">$9</span>
                        <span className="text-sm text-text-secondary">/month</span>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full line-through">$12</span>
                        <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">-25%</span>
                      </div>
                      <p className="text-sm text-text-secondary mb-4">108 billed annually</p>
                      <p className="text-sm text-text-secondary mb-4">Save 30/year</p>
                      <p className="text-sm text-text-secondary mb-6">Everything you need to succeed<br/>5 cards for different contexts</p>
                      <div className="space-y-2 text-left text-sm mb-6">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>5 active cards</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>Unlimited monthly views</span>
                        </div>
                      </div>
                    </div>

                    {/* Starter Plan */}
                    <div className="border border-border rounded-xl p-6 text-center">
                      <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <div className="w-4 h-4 bg-blue-600 rounded"></div>
                      </div>
                      <h3 className="text-lg font-bold text-text-heading mb-2">Starter</h3>
                      <div className="text-2xl font-bold text-text-heading mb-4">$0</div>
                      <p className="text-sm text-text-secondary mb-4">Try before you buy</p>
                      <p className="text-sm text-text-secondary mb-6">Fully functional digital business card</p>
                      <div className="space-y-2 text-left text-sm mb-6">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>1 active card</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>500 monthly card views</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>50 contacts storage</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>100 AI credits/month (~10</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Affiliate Tab */}
          <TabsContent value="affiliate">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Affiliate Program</CardTitle>
                <p className="text-sm text-text-secondary">Earn 20% lifetime commission by referring new users to Leo</p>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Earnings Overview */}
                <div className="grid grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <span className="text-xl font-bold">$</span>
                    </div>
                    <div className="text-2xl font-bold text-text-heading">$0</div>
                    <div className="text-sm text-text-secondary">Total Earnings</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    <div className="text-2xl font-bold text-text-heading">$0</div>
                    <div className="text-sm text-text-secondary">This Month</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Users className="h-6 w-6" />
                    </div>
                    <div className="text-2xl font-bold text-text-heading">0</div>
                    <div className="text-sm text-text-secondary">Active Referrals</div>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <BarChart3 className="h-6 w-6" />
                    </div>
                    <div className="text-2xl font-bold text-text-heading">0%</div>
                    <div className="text-sm text-text-secondary">Conversion Rate</div>
                  </div>
                </div>

                {/* Referral Links */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Your Referral Link</Label>
                    <div className="flex gap-2">
                      <Input 
                        value="https://heyleo.ai/ref/demo123" 
                        readOnly 
                        className="bg-muted"
                      />
                      <Button variant="outline" size="sm">Copy</Button>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Button variant="outline" size="sm" className="gap-2">
                        <Mail className="h-4 w-4" />
                        Share via Email
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Share2 className="h-4 w-4" />
                        Share on X
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-2 block">Your Referral Code</Label>
                    <div className="flex gap-2">
                      <Input 
                        value="DEMO123" 
                        readOnly 
                        className="bg-muted text-xl font-bold"
                      />
                      <Button variant="outline" size="sm">Copy</Button>
                    </div>
                    <p className="text-xs text-text-secondary mt-2">
                      Your referrals can also use this code during signup to get credited to your account.
                    </p>
                  </div>
                </div>

                {/* Program Details */}
                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <span className="text-xl font-bold">$</span>
                    </div>
                    <h4 className="font-semibold text-text-heading mb-2">20% Commission</h4>
                    <p className="text-sm text-text-secondary">Earn 20% of every subscription payment from your referrals - for life!</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Calendar className="h-6 w-6" />
                    </div>
                    <h4 className="font-semibold text-text-heading mb-2">Monthly Payouts</h4>
                    <p className="text-sm text-text-secondary">Receive your earnings every month via PayPal or bank transfer.</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <CheckCircle className="h-6 w-6" />
                    </div>
                    <h4 className="font-semibold text-text-heading mb-2">No Minimum</h4>
                    <p className="text-sm text-text-secondary">No minimum threshold - get paid for every successful referral.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Notifications</CardTitle>
                <p className="text-sm text-text-secondary">Manage how you receive notifications</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-text-heading">Email Notifications</h4>
                      <p className="text-sm text-text-secondary">Receive updates via email</p>
                    </div>
                    <Switch 
                      checked={notifications.emailNotifications}
                      onCheckedChange={(checked) => handleNotificationChange("emailNotifications", checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-text-heading">Push Notifications</h4>
                      <p className="text-sm text-text-secondary">Receive browser notifications</p>
                    </div>
                    <Switch 
                      checked={notifications.pushNotifications}
                      onCheckedChange={(checked) => handleNotificationChange("pushNotifications", checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-text-heading">Weekly Reports</h4>
                      <p className="text-sm text-text-secondary">Get weekly analytics summaries</p>
                    </div>
                    <Switch 
                      checked={notifications.weeklyReports}
                      onCheckedChange={(checked) => handleNotificationChange("weeklyReports", checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-text-heading">Contact Alerts</h4>
                      <p className="text-sm text-text-secondary">Notify when someone views your card</p>
                    </div>
                    <Switch 
                      checked={notifications.contactAlerts}
                      onCheckedChange={(checked) => handleNotificationChange("contactAlerts", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Login & Security</CardTitle>
                <p className="text-sm text-text-secondary">Manage your account security settings</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-text-secondary">Security settings coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

function Calendar(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}

function Mail(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4 4 16 0c1.1 0 2 .9 2 2l0 12c0 1.1-.9 2-2 2l-16 0c-1.1 0-2-.9-2-2l0-12c0-1.1.9-2 2-2"/>
      <path d="m22 6-10 7L2 6"/>
    </svg>
  );
}

function CheckCircle(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22,4 12,14.01 9,11.01"/>
    </svg>
  );
}