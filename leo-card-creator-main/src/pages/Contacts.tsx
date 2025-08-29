import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Edit, 
  Trash2,
  Mail,
  Phone,
  ExternalLink
} from "lucide-react";

const mockContacts = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@techcorp.com",
    company: "TechCorp Solutions",
    title: "Senior Product Manager",
    phone: "+1-555-0123",
    location: "San Francisco, CA",
    source: "QR Code",
    avatar: "SJ",
    avatarColor: "bg-red-500"
  },
  {
    id: 2,
    name: "Michael Chen", 
    email: "michael.chen@startup.io",
    company: "StartupHub",
    title: "CTO",
    phone: "+1-555-0124",
    location: "New York, NY",
    source: "Link",
    avatar: "MC",
    avatarColor: "bg-blue-500"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.r@creativestudio.com", 
    company: "Creative Studio",
    title: "Marketing Director",
    phone: "+1-555-0125",
    location: "Los Angeles, CA",
    source: "AI Chat",
    avatar: "ER",
    avatarColor: "bg-green-500"
  },
  {
    id: 4,
    name: "David Kim",
    email: "david.kim@fintech.com",
    company: "FinTech Innovations", 
    title: "VP of Engineering",
    phone: "+1-555-0126",
    location: "Austin, TX",
    source: "Referral",
    avatar: "DK",
    avatarColor: "bg-purple-500"
  },
  {
    id: 5,
    name: "Lisa Wang",
    email: "lisa.wang@healthtech.co",
    company: "HealthTech Solutions",
    title: "Head of Product",
    phone: "+1-555-0127", 
    location: "Seattle, WA",
    source: "Social",
    avatar: "LW",
    avatarColor: "bg-pink-500"
  }
];

export default function Contacts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const filteredContacts = mockContacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout 
      title="Contacts" 
      subtitle="Manage your professional network"
    >
      <div className="p-6">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Users className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-heading">Contacts</h1>
              <p className="text-text-secondary">Manage your professional network</p>
            </div>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Contact
          </Button>
        </div>

        {/* Search and Filter Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
              <Input
                placeholder="Search contacts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>All Contacts</DropdownMenuItem>
                <DropdownMenuItem>QR Code</DropdownMenuItem>
                <DropdownMenuItem>Direct Link</DropdownMenuItem>
                <DropdownMenuItem>AI Chat</DropdownMenuItem>
                <DropdownMenuItem>Social Media</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Newest First
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setSortBy("newest")}>Newest First</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("oldest")}>Oldest First</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("name")}>Name A-Z</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy("company")}>Company A-Z</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Contacts Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-12"></TableHead>
                <TableHead className="font-semibold">NAME</TableHead>
                <TableHead className="font-semibold">EMAIL</TableHead>
                <TableHead className="font-semibold">COMPANY</TableHead>
                <TableHead className="font-semibold">TITLE</TableHead>
                <TableHead className="font-semibold">PHONE</TableHead>
                <TableHead className="font-semibold">LOCATION</TableHead>
                <TableHead className="font-semibold">SOURCE</TableHead>
                <TableHead className="font-semibold">TAGGED</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredContacts.map((contact) => (
                <TableRow key={contact.id} className="hover:bg-muted/50">
                  <TableCell>
                    <Avatar className={`w-8 h-8 ${contact.avatarColor} text-white`}>
                      <AvatarFallback className={`${contact.avatarColor} text-white text-xs font-semibold`}>
                        {contact.avatar}
                      </AvatarFallback>
                    </Avatar>
                  </TableCell>
                  <TableCell className="font-medium">{contact.name}</TableCell>
                  <TableCell className="text-text-secondary">{contact.email}</TableCell>
                  <TableCell>{contact.company}</TableCell>
                  <TableCell className="text-text-secondary">{contact.title}</TableCell>
                  <TableCell className="text-text-secondary">{contact.phone}</TableCell>
                  <TableCell className="text-text-secondary">{contact.location}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      contact.source === "QR Code" ? "bg-blue-100 text-blue-800" :
                      contact.source === "Link" ? "bg-green-100 text-green-800" :
                      contact.source === "AI Chat" ? "bg-purple-100 text-purple-800" :
                      contact.source === "Referral" ? "bg-orange-100 text-orange-800" :
                      "bg-pink-100 text-pink-800"
                    }`}>
                      {contact.source}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Prospect
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2">
                          <Edit className="h-4 w-4" />
                          Edit Contact
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <Mail className="h-4 w-4" />
                          Send Email
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <Phone className="h-4 w-4" />
                          Call
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <ExternalLink className="h-4 w-4" />
                          View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-destructive">
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Empty State */}
        {filteredContacts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-text-secondary" />
            </div>
            <h3 className="text-lg font-semibold text-text-heading mb-2">No contacts found</h3>
            <p className="text-text-secondary mb-4">
              {searchTerm ? "Try adjusting your search terms" : "Start building your professional network"}
            </p>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Your First Contact
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}