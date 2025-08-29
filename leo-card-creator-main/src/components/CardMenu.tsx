import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreVertical, Edit, Share, Copy, Send, Trash2 } from "lucide-react";

interface CardMenuProps {
  cardId: number;
  onEdit: (cardId: number) => void;
  onShare: (cardId: number) => void;
  onDuplicate: (cardId: number) => void;
  onPost: (cardId: number) => void;
  onDelete: (cardId: number) => void;
}

export function CardMenu({ cardId, onEdit, onShare, onDuplicate, onPost, onDelete }: CardMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40 bg-background border border-border shadow-lg">
        <DropdownMenuItem
          onClick={() => onEdit(cardId)}
          className="cursor-pointer flex items-center gap-2"
        >
          <Edit className="h-4 w-4" />
          Edit
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onShare(cardId)}
          className="cursor-pointer flex items-center gap-2"
        >
          <Share className="h-4 w-4" />
          Share
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onDuplicate(cardId)}
          className="cursor-pointer flex items-center gap-2"
        >
          <Copy className="h-4 w-4" />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onPost(cardId)}
          className="cursor-pointer flex items-center gap-2"
        >
          <Send className="h-4 w-4" />
          Post
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => onDelete(cardId)}
          className="cursor-pointer flex items-center gap-2 text-destructive"
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}