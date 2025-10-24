import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface FilterBarProps {
  sortBy: string;
  onSortChange: (value: string) => void;
  selectedFilters: string[];
  onFilterToggle: (filter: string) => void;
}

const DIETARY_FILTERS = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free"];

export function FilterBar({
  sortBy,
  onSortChange,
  selectedFilters,
  onFilterToggle,
}: FilterBarProps) {
  return (
    <div className="sticky top-0 z-40 bg-background border-b py-4 px-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Sort by:</span>
          <Select value={sortBy} onValueChange={onSortChange}>
            <SelectTrigger className="w-[180px]" data-testid="select-sort">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="match">Match %</SelectItem>
              <SelectItem value="time">Cooking Time</SelectItem>
              <SelectItem value="name">Name</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium">Filters:</span>
          {DIETARY_FILTERS.map((filter) => (
            <Badge
              key={filter}
              variant={selectedFilters.includes(filter) ? "default" : "secondary"}
              className="cursor-pointer hover-elevate active-elevate-2"
              onClick={() => onFilterToggle(filter)}
              data-testid={`filter-${filter.toLowerCase()}`}
            >
              {filter}
            </Badge>
          ))}
          {selectedFilters.length > 0 && (
            <Badge
              variant="outline"
              className="cursor-pointer"
              onClick={() => selectedFilters.forEach(onFilterToggle)}
              data-testid="badge-clear-filters"
            >
              Clear ({selectedFilters.length})
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
