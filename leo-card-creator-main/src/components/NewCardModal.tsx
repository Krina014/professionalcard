import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Briefcase, Star, Users, X } from "lucide-react";
import { motion } from "framer-motion";

export type CardType = "Business" | "Personal" | "Networking";

interface NewCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateCard: (cardData: {
    name: string;
    description: string;
    type: CardType;
  }) => void;
}

const cardTypes = [
  { id: "Business" as CardType, label: "Business", icon: Briefcase },
  { id: "Personal" as CardType, label: "Personal", icon: Star },
  { id: "Networking" as CardType, label: "Networking", icon: Users },
];

export function NewCardModal({ isOpen, onClose, onCreateCard }: NewCardModalProps) {
  const [cardName, setCardName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedType, setSelectedType] = useState<CardType>("Business");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cardName.trim()) {
      onCreateCard({
        name: cardName,
        description,
        type: selectedType,
      });
      // Reset form
      setCardName("");
      setDescription("");
      setSelectedType("Business");
      onClose();
    }
  };

  const handleClose = () => {
    setCardName("");
    setDescription("");
    setSelectedType("Business");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-xl font-bold text-text-heading">
            Create New Card
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="h-6 w-6 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>
        
        <div className="space-y-1 mb-6">
          <p className="text-sm text-text-secondary">
            Give your card a name and tell us what it's for
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="cardName" className="text-sm font-medium text-text-heading">
              Card Name <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <Input
                id="cardName"
                value={cardName}
                onChange={(e) => setCardName(e.target.value.slice(0, 50))}
                placeholder="e.g., Professional Card, Networking Card"
                className="pr-12"
                required
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-secondary">
                {cardName.length}/50
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium text-text-heading">
              Description
            </Label>
            <div className="relative">
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value.slice(0, 150))}
                placeholder="Brief description of how you'll use this card (optional)"
                className="min-h-[80px] pr-12 resize-none"
              />
              <span className="absolute bottom-3 right-3 text-xs text-text-secondary">
                {description.length}/150
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium text-text-heading">
              Card Type
            </Label>
            <div className="grid grid-cols-3 gap-3">
              {cardTypes.map((type) => (
                <motion.button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedType(type.id)}
                  className={`p-4 rounded-xl border-2 transition-all text-center ${
                    selectedType === type.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <type.icon
                    className={`h-6 w-6 mx-auto mb-2 ${
                      selectedType === type.id ? "text-primary" : "text-text-secondary"
                    }`}
                  />
                  <span
                    className={`text-sm font-medium ${
                      selectedType === type.id ? "text-primary" : "text-text-body"
                    }`}
                  >
                    {type.label}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={!cardName.trim()}
            >
              Create Card
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}