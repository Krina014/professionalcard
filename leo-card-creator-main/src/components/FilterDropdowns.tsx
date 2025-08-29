import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

interface FilterDropdownsProps {
  onStatusFilter: (status: string) => void;
  onTypeFilter: (type: string) => void;
  onSortFilter: (sort: string) => void;
}

export function FilterDropdowns({ onStatusFilter, onTypeFilter, onSortFilter }: FilterDropdownsProps) {
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [selectedType, setSelectedType] = useState("All Types");
  const [selectedSort, setSelectedSort] = useState("Last Modified");

  const statusOptions = ["All Status", "Professional", "Active", "Draft", "Paused"];
  const typeOptions = ["All Types", "Business", "Personal", "Networking"];
  const sortOptions = ["Last Modified", "Name A–Z", "Most Views", "Most Leads", "Best Conversion", "Date Created"];

  const handleStatusChange = (status: string) => {
    setSelectedStatus(status);
    onStatusFilter(status);
  };

  const handleTypeChange = (type: string) => {
    setSelectedType(type);
    onTypeFilter(type);
  };

  const handleSortChange = (sort: string) => {
    setSelectedSort(sort);
    onSortFilter(sort);
  };

  return (
    <div className="flex gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="justify-between w-32">
            {selectedStatus}
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-32 bg-background border border-border shadow-lg">
          {statusOptions.map((status) => (
            <DropdownMenuItem
              key={status}
              onClick={() => handleStatusChange(status)}
              className={`cursor-pointer ${
                selectedStatus === status ? "bg-muted" : ""
              }`}
            >
              {status}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="justify-between w-32">
            {selectedType}
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-32 bg-background border border-border shadow-lg">
          {typeOptions.map((type) => (
            <DropdownMenuItem
              key={type}
              onClick={() => handleTypeChange(type)}
              className={`cursor-pointer ${
                selectedType === type ? "bg-muted" : ""
              }`}
            >
              {type}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="justify-between w-40">
            {selectedSort}
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-40 bg-background border border-border shadow-lg">
          {sortOptions.map((sort) => (
            <DropdownMenuItem
              key={sort}
              onClick={() => handleSortChange(sort)}
              className={`cursor-pointer ${
                selectedSort === sort ? "bg-muted" : ""
              }`}
            >
              {sort}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}