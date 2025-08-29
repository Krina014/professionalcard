import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Layout } from "@/components/Layout";
import { NewCardModal, CardType } from "@/components/NewCardModal";
import { FilterDropdowns } from "@/components/FilterDropdowns";
import { CardMenu } from "@/components/CardMenu";
import { Plus, Building2, MapPin, Eye, MessageSquare, Target, Filter, Grid3X3, List, Search, Clock, Edit } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

// Mock data for existing cards
const initialMockCards = [
  {
    id: 1,
    name: "Professional Card",
    fullName: "Taylor Morgan",
    title: "Senior Product Manager",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    avatar: "/api/placeholder/80/80",
    views: 156,
    chats: 23,
    leads: 12,
    type: "Business" as CardType,
    status: "Active" as const,
    timestamp: "Just now",
    description: "Professional networking and business development"
  },
  {
    id: 2,
    name: "Networking Card", 
    fullName: "Taylor Morgan",
    title: "Tech Entrepreneur",
    company: "StartupHub",
    location: "New York, NY",
    avatar: "/api/placeholder/80/80",
    views: 89,
    chats: 15,
    leads: 8,
    type: "Networking" as CardType,
    status: "Active" as const,
    timestamp: "2h ago",
    description: "Startup networking and investment opportunities"
  },
  {
    id: 3,
    name: "Personal Brand",
    fullName: "Taylor Morgan",
    title: "Creative Professional", 
    company: "Freelance",
    location: "Los Angeles, CA",
    avatar: "/api/placeholder/80/80",
    views: 34,
    chats: 8,
    leads: 2,
    type: "Personal" as CardType,
    status: "Draft" as const,
    timestamp: "1d ago",
    description: "Personal branding and creative portfolio"
  }
];

const statsData = [
  {
    icon: Target,
    label: "Total Cards",
    value: "3",
    color: "text-cardType-professional"
  },
  {
    icon: Eye,
    label: "Total Views", 
    value: "279",
    color: "text-green-600"
  },
  {
    icon: MessageSquare,
    label: "AI Conversations",
    value: "46", 
    color: "text-cardType-networking"
  },
  {
    icon: Target,
    label: "Contacts Captured",
    value: "22",
    color: "text-leo-orange"
  }
];

function CreditCard(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="5" rx="2"/>
      <line x1="2" y1="10" x2="22" y2="10"/>
    </svg>
  );
}

type ViewMode = "grid" | "list";

export default function Cards() {
  const navigate = useNavigate();
  const [cards, setCards] = useState(initialMockCards);
  const [filteredCards, setFilteredCards] = useState(initialMockCards);
  const [isNewCardModalOpen, setIsNewCardModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getCardGradient = (type: CardType) => {
    switch (type) {
      case "Business":
        return "bg-gradient-to-br from-cardType-professional to-cardType-professional-dark";
      case "Networking":
        return "bg-gradient-to-br from-cardType-networking to-cardType-networking-dark";
      case "Personal":
        return "bg-gradient-to-br from-cardType-personal to-cardType-personal-dark";
      default:
        return "bg-gradient-to-br from-primary to-primary-hover";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Draft":
        return "bg-yellow-100 text-yellow-800";
      case "Paused":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleCardClick = (cardId: number) => {
    navigate(`/editor/${cardId}`);
  };

  const handleNewCard = () => {
    setIsNewCardModalOpen(true);
  };

  const handleCreateCard = (cardData: { name: string; description: string; type: CardType }) => {
    const newCard = {
      id: cards.length + 1,
      name: cardData.name,
      fullName: "Taylor Morgan",
      title: "New Professional",
      company: "Leo Cards",
      location: "Remote",
      avatar: "/api/placeholder/80/80",
      views: 0,
      chats: 0,
      leads: 0,
      type: cardData.type,
      status: "Draft" as const,
      timestamp: "Just now",
      description: cardData.description
    };
    
    const updatedCards = [...cards, newCard];
    setCards(updatedCards);
    setFilteredCards(updatedCards);
    toast.success("Card created successfully!");
  };

  const handleStatusFilter = (status: string) => {
    filterCards(searchQuery, status, null, null);
  };

  const handleTypeFilter = (type: string) => {
    filterCards(searchQuery, null, type, null);
  };

  const handleSortFilter = (sort: string) => {
    filterCards(searchQuery, null, null, sort);
  };

  const filterCards = (search: string, status: string | null, type: string | null, sort: string | null) => {
    let filtered = [...cards];

    // Search filter
    if (search) {
      filtered = filtered.filter(card => 
        card.name.toLowerCase().includes(search.toLowerCase()) ||
        card.fullName.toLowerCase().includes(search.toLowerCase()) ||
        card.company.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Status filter
    if (status && status !== "All Status") {
      filtered = filtered.filter(card => card.status === status);
    }

    // Type filter
    if (type && type !== "All Types") {
      filtered = filtered.filter(card => card.type === type);
    }

    // Sort
    if (sort) {
      switch (sort) {
        case "Name A–Z":
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "Most Views":
          filtered.sort((a, b) => b.views - a.views);
          break;
        case "Most Leads":
          filtered.sort((a, b) => b.leads - a.leads);
          break;
        case "Best Conversion":
          filtered.sort((a, b) => (b.leads / Math.max(b.views, 1)) - (a.leads / Math.max(a.views, 1)));
          break;
        default:
          // Last Modified (default)
          break;
      }
    }

    setFilteredCards(filtered);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    filterCards(query, null, null, null);
  };

  // Card menu actions
  const handleEdit = (cardId: number) => {
    navigate(`/editor/${cardId}`);
  };

  const handleShare = (cardId: number) => {
    const card = cards.find(c => c.id === cardId);
    if (card) {
      navigator.clipboard.writeText(`https://leo-cards.com/card/${cardId}`);
      toast.success("Card link copied to clipboard!");
    }
  };

  const handleDuplicate = (cardId: number) => {
    const card = cards.find(c => c.id === cardId);
    if (card) {
      const duplicatedCard = {
        ...card,
        id: cards.length + 1,
        name: `${card.name} Copy`,
        timestamp: "Just now"
      };
      const updatedCards = [...cards, duplicatedCard];
      setCards(updatedCards);
      setFilteredCards(updatedCards);
      toast.success("Card duplicated successfully!");
    }
  };

  const handlePost = (cardId: number) => {
    const updatedCards = cards.map(card => 
      card.id === cardId ? { ...card, status: "Active" as const } : card
    );
    setCards(updatedCards);
    setFilteredCards(updatedCards);
    toast.success("Card posted successfully!");
  };

  const handleDelete = (cardId: number) => {
    const updatedCards = cards.filter(card => card.id !== cardId);
    setCards(updatedCards);
    setFilteredCards(updatedCards);
    toast.success("Card deleted successfully!");
  };

  return (
    <Layout 
      title="My Cards" 
      subtitle="Create and manage your AI-powered digital business cards"
      showActions={true}
    >
      <div className="p-6">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <CreditCard className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-heading">My Cards</h1>
              <p className="text-text-secondary">Create and manage your AI-powered digital business cards</p>
            </div>
          </div>
          <Button onClick={handleNewCard} className="gap-2">
            <Plus className="h-4 w-4" />
            New Card
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="border border-border hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-text-heading">{stat.value}</p>
                      <p className="text-sm text-text-secondary">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Search and Filter Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Search cards..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 pr-4 py-2 border border-input rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring w-64"
              />
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="gap-2"
            >
              <Grid3X3 className="h-4 w-4" />
              Grid
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="gap-2"
            >
              <List className="h-4 w-4" />
              List
            </Button>
          </div>
        </div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <FilterDropdowns
                onStatusFilter={handleStatusFilter}
                onTypeFilter={handleTypeFilter}
                onSortFilter={handleSortFilter}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cards Grid/List */}
        <AnimatePresence mode="wait">
          {viewMode === "grid" ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="group cursor-pointer hover:shadow-lg transition-all duration-200 border border-border rounded-xl overflow-hidden">
                    <CardContent className="p-0">
                      {/* Card Preview */}
                      <div 
                        className={`h-48 ${getCardGradient(card.type)} p-6 text-white relative overflow-hidden`}
                        onClick={() => handleCardClick(card.id)}
                      >
                        <div className="absolute top-4 right-4">
                          <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                            Leo Card
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mt-12">
                          <Avatar className="w-16 h-16 border-2 border-white/20">
                            <AvatarImage src={card.avatar} alt={card.fullName} />
                            <AvatarFallback className="bg-white/20 text-white">
                              {getInitials(card.fullName)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold text-white text-lg">{card.fullName}</h3>
                            <p className="text-sm text-white/80">{card.title}</p>
                          </div>
                        </div>
                      </div>

                      {/* Card Info */}
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-semibold text-text-heading">{card.name}</h4>
                          <CardMenu
                            cardId={card.id}
                            onEdit={handleEdit}
                            onShare={handleShare}
                            onDuplicate={handleDuplicate}
                            onPost={handlePost}
                            onDelete={handleDelete}
                          />
                        </div>

                        <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
                          <div className="flex items-center gap-1">
                            <Building2 className="h-3 w-3" />
                            <span>{card.company}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>{card.location}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                          <div className="text-center">
                            <p className="font-semibold text-text-heading">{card.views}</p>
                            <p className="text-text-secondary">Views</p>
                          </div>
                          <div className="text-center">
                            <p className="font-semibold text-text-heading">{card.chats}</p>
                            <p className="text-text-secondary">Chats</p>
                          </div>
                          <div className="text-center">
                            <p className="font-semibold text-text-heading">{card.leads}</p>
                            <p className="text-text-secondary">Leads</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-border text-xs text-text-secondary">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{card.timestamp}</span>
                          </div>
                          <Badge className={getStatusBadgeColor(card.status)}>
                            {card.status}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {filteredCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-md transition-all duration-200 border border-border rounded-xl">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-4 flex-1">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={card.avatar} alt={card.fullName} />
                            <AvatarFallback>{getInitials(card.fullName)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold text-text-heading">{card.name}</h4>
                            <p className="text-sm text-text-body">{card.fullName} – {card.title}</p>
                            <p className="text-xs text-text-secondary">{card.company} • {card.location}</p>
                          </div>
                        </div>
                        
                        <Badge className={getStatusBadgeColor(card.status)}>
                          {card.status}
                        </Badge>

                        <div className="flex items-center gap-6 text-sm">
                          <div className="text-center">
                            <p className="font-semibold text-text-heading">{card.views}</p>
                            <p className="text-text-secondary">Views</p>
                          </div>
                          <div className="text-center">
                            <p className="font-semibold text-text-heading">{card.chats}</p>
                            <p className="text-text-secondary">Chats</p>
                          </div>
                          <div className="text-center">
                            <p className="font-semibold text-text-heading">{card.leads}</p>
                            <p className="text-text-secondary">Leads</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            onClick={() => handleEdit(card.id)}
                            className="gap-2"
                          >
                            <Edit className="h-3 w-3" />
                            Edit
                          </Button>
                          <CardMenu
                            cardId={card.id}
                            onEdit={handleEdit}
                            onShare={handleShare}
                            onDuplicate={handleDuplicate}
                            onPost={handlePost}
                            onDelete={handleDelete}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <NewCardModal
          isOpen={isNewCardModalOpen}
          onClose={() => setIsNewCardModalOpen(false)}
          onCreateCard={handleCreateCard}
        />
      </div>
    </Layout>
  );
}