import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  BarChart3, 
  Eye, 
  Users, 
  MessageSquare, 
  Target,
  TrendingUp,
  TrendingDown,
  Clock
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const kpiData = [
  {
    title: "Total Views",
    value: "993",
    icon: Eye,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    change: "+12%",
    trend: "up"
  },
  {
    title: "Unique Visitors", 
    value: "625",
    icon: Users,
    color: "text-green-600",
    bgColor: "bg-green-100",
    change: "+8%",
    trend: "up"
  },
  {
    title: "AI Conversations",
    value: "284",
    icon: MessageSquare,
    color: "text-purple-600", 
    bgColor: "bg-purple-100",
    change: "+23%",
    trend: "up"
  },
  {
    title: "Contacts Captured",
    value: "141",
    icon: Target,
    color: "text-orange-600",
    bgColor: "bg-orange-100",
    change: "-5%",
    trend: "down"
  }
];

const trafficData = [
  { date: "31 Jul", views: 45, chats: 12, contacts: 8 },
  { date: "3 Aug", views: 52, chats: 15, contacts: 12 },
  { date: "6 Aug", views: 48, chats: 18, contacts: 10 },
  { date: "9 Aug", views: 61, chats: 22, contacts: 15 },
  { date: "12 Aug", views: 55, chats: 19, contacts: 13 },
  { date: "15 Aug", views: 67, chats: 25, contacts: 18 },
  { date: "18 Aug", views: 59, chats: 21, contacts: 14 },
  { date: "21 Aug", views: 73, chats: 28, contacts: 20 },
  { date: "24 Aug", views: 68, chats: 24, contacts: 17 },
  { date: "28 Aug", views: 75, chats: 30, contacts: 22 }
];

const trafficSourceData = [
  { name: "QR Code", value: 35, visits: 350, color: "#FF6B35" },
  { name: "Direct Link", value: 28, visits: 280, color: "#22C55E" }, 
  { name: "Email Signature", value: 20, visits: 200, color: "#3B82F6" },
  { name: "AI Chat", value: 12, visits: 120, color: "#F59E0B" },
  { name: "Social Media", value: 5, visits: 50, color: "#EC4899" }
];

const geographicData = [
  { country: "United States", code: "US", visitors: 245, percentage: 42 },
  { country: "Canada", code: "CA", visitors: 89, percentage: 15 },
  { country: "United Kingdom", code: "GB", visitors: 67, percentage: 11 },
  { country: "Germany", code: "DE", visitors: 45, percentage: 8 },
  { country: "France", code: "FR", visitors: 38, percentage: 6 },
  { country: "Others", code: "XX", visitors: 106, percentage: 18 }
];

export default function Analytics() {
  return (
    <Layout 
      title="Analytics" 
      subtitle="Track your networking performance and insights"
    >
      <div className="p-6">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-heading">Analytics</h1>
              <p className="text-text-secondary">Track your networking performance and insights</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select defaultValue="30">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
                <SelectItem value="365">Last year</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cards</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="networking">Networking</SelectItem>
                <SelectItem value="personal">Personal</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi, index) => (
            <Card key={kpi.title} className="border border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary mb-1">{kpi.title}</p>
                    <p className="text-2xl font-bold text-text-heading">{kpi.value}</p>
                    <div className="flex items-center gap-1 mt-2">
                      {kpi.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 text-green-600" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-600" />
                      )}
                      <span className={`text-xs font-medium ${
                        kpi.trend === "up" ? "text-green-600" : "text-red-600"
                      }`}>
                        {kpi.change}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 rounded-lg ${kpi.bgColor} ${kpi.color} flex items-center justify-center`}>
                    <kpi.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Traffic Overview */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Traffic Overview</CardTitle>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span className="text-text-secondary">Views: 993 this week</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-text-secondary">Chats: 284 this week</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-text-secondary">Contacts: 141 this week</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" stroke="#6B7280" fontSize={12} />
                  <YAxis stroke="#6B7280" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#FF6B35" 
                    strokeWidth={2}
                    dot={{ fill: '#FF6B35', strokeWidth: 2 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="chats" 
                    stroke="#22C55E" 
                    strokeWidth={2}
                    dot={{ fill: '#22C55E', strokeWidth: 2 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="contacts" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    dot={{ fill: '#3B82F6', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Key Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Key Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">14.2%</div>
                <div className="text-lg font-semibold text-text-heading mb-1">conversion rate</div>
                <div className="w-full bg-primary/10 rounded-full h-2 mb-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "14.2%" }}></div>
                </div>
                <p className="text-sm text-text-secondary">1 in 7 visitors become contacts</p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <BarChart3 className="h-4 w-4 text-text-secondary" />
                  <span className="text-sm font-medium text-text-secondary">Quick Stats</span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">81.5% engaged</span>
                    <span className="font-medium">511 visitors</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">23.5% came back</span>
                    <span className="font-medium">147 visitors</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">2m 34s avg time</span>
                    <span className="font-medium">All visitors</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Traffic Sources */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Traffic Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-6">
                <div className="relative">
                  <ResponsiveContainer width={200} height={200}>
                    <PieChart>
                      <Pie
                        data={trafficSourceData}
                        cx={100}
                        cy={100}
                        outerRadius={80}
                        dataKey="value"
                        startAngle={90}
                        endAngle={450}
                      >
                        {trafficSourceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xl font-bold text-text-heading">1,000</div>
                      <div className="text-xs text-text-secondary">Total Visits</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 flex-1 ml-6">
                  {trafficSourceData.map((source) => (
                    <div key={source.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: source.color }}
                        ></div>
                        <span className="text-sm text-text-secondary">{source.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-text-heading">{source.value}%</div>
                        <div className="text-xs text-text-secondary">{source.visits} visits</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Geographic Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Geographic Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {geographicData.map((country) => (
                  <div key={country.code} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-muted rounded flex items-center justify-center text-xs font-semibold">
                        {country.code}
                      </div>
                      <span className="text-sm font-medium text-text-heading">{country.country}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-20 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${country.percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-right min-w-[60px]">
                        <div className="text-sm font-medium text-text-heading">{country.visitors}</div>
                        <div className="text-xs text-text-secondary">{country.percentage}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}