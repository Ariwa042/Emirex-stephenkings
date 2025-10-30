import { useState } from "react";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface FilterSidebarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedTypes: string[];
  onTypeChange: (types: string[]) => void;
  yearRange: [number, number];
  onYearRangeChange: (range: [number, number]) => void;
  selectedAdaptations: string[];
  onAdaptationChange: (adaptations: string[]) => void;
  onClearFilters: () => void;
}

const typeOptions = [
  { label: "Novels & Novellas", value: "novels", children: ["Novel", "Novella"] },
  { label: "Collections", value: "collections", children: ["Story Collection"] },
  { label: "Nonfiction", value: "nonfiction", children: ["Nonfiction", "Essay"] },
  { label: "Audiobooks", value: "audiobooks", children: ["Audiobook"] },
  { label: "Short Works", value: "short", children: ["Short Story"] },
  { label: "Anthologies", value: "anthologies", children: ["Anthology"] },
  { label: "Screenplays", value: "screenplays", children: ["Screenplay"] },
  { label: "Limited Editions", value: "limited", children: ["Limited Edition"] },
  { label: "Uncollected", value: "uncollected", children: ["Uncollected"] },
  { label: "Unpublished", value: "unpublished", children: ["Unpublished"] },
  { label: "Interviews", value: "interviews", children: ["Interview"] },
  { label: "Speeches", value: "speeches", children: ["Speech"] },
  { label: "Poems", value: "poems", children: ["Poem"] },
  { label: "Bachman Books", value: "bachman", children: ["Bachman Novel"] },
];

const adaptationOptions = [
  { label: "Film", value: "film" },
  { label: "Television", value: "television" },
  { label: "Stage", value: "stage" },
];

export function WorksFilterSidebar({
  searchTerm,
  onSearchChange,
  selectedTypes,
  onTypeChange,
  yearRange,
  onYearRangeChange,
  selectedAdaptations,
  onAdaptationChange,
  onClearFilters,
}: FilterSidebarProps) {
  const [showTypeFilter, setShowTypeFilter] = useState(true);
  const [showYearFilter, setShowYearFilter] = useState(true);
  const [showAdaptationFilter, setShowAdaptationFilter] = useState(true);

  const handleTypeToggle = (typeValue: string, children: string[]) => {
    const allChildrenSelected = children.every(child => selectedTypes.includes(child));
    
    if (allChildrenSelected) {
      onTypeChange(selectedTypes.filter(t => !children.includes(t)));
    } else {
      const newTypes = [...selectedTypes];
      children.forEach(child => {
        if (!newTypes.includes(child)) {
          newTypes.push(child);
        }
      });
      onTypeChange(newTypes);
    }
  };

  const handleAdaptationToggle = (adaptation: string) => {
    if (selectedAdaptations.includes(adaptation)) {
      onAdaptationChange(selectedAdaptations.filter(a => a !== adaptation));
    } else {
      onAdaptationChange([...selectedAdaptations, adaptation]);
    }
  };

  const isTypeChecked = (children: string[]) => {
    return children.every(child => selectedTypes.includes(child));
  };

  return (
    <aside className="w-full lg:w-80 bg-card border-r border-border sticky top-0 h-screen overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Search */}
        <div className="space-y-2">
          <Label htmlFor="search" className="text-sm font-semibold">Search Works</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              type="text"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Filter by Type */}
        <div className="space-y-3">
          <button
            onClick={() => setShowTypeFilter(!showTypeFilter)}
            className="flex items-center justify-between w-full text-sm font-semibold hover:text-primary transition-colors"
          >
            <span>Filter by Type</span>
            {showTypeFilter ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          
          {showTypeFilter && (
            <div className="space-y-2 pl-2">
              {typeOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={option.value}
                    checked={isTypeChecked(option.children)}
                    onCheckedChange={() => handleTypeToggle(option.value, option.children)}
                  />
                  <Label
                    htmlFor={option.value}
                    className="text-sm cursor-pointer hover:text-primary transition-colors"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Filter by Year */}
        <div className="space-y-3">
          <button
            onClick={() => setShowYearFilter(!showYearFilter)}
            className="flex items-center justify-between w-full text-sm font-semibold hover:text-primary transition-colors"
          >
            <span>Filter by Year</span>
            {showYearFilter ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          
          {showYearFilter && (
            <div className="space-y-4 pl-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{yearRange[0]}</span>
                <span>{yearRange[1]}</span>
              </div>
              <Slider
                min={1960}
                max={2025}
                step={1}
                value={yearRange}
                onValueChange={(value) => onYearRangeChange(value as [number, number])}
                className="w-full"
              />
            </div>
          )}
        </div>

        {/* Filter by Adaptation */}
        <div className="space-y-3">
          <button
            onClick={() => setShowAdaptationFilter(!showAdaptationFilter)}
            className="flex items-center justify-between w-full text-sm font-semibold hover:text-primary transition-colors"
          >
            <span>Filter by Adaptation</span>
            {showAdaptationFilter ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          
          {showAdaptationFilter && (
            <div className="space-y-2 pl-2">
              {adaptationOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={option.value}
                    checked={selectedAdaptations.includes(option.value)}
                    onCheckedChange={() => handleAdaptationToggle(option.value)}
                  />
                  <Label
                    htmlFor={option.value}
                    className="text-sm cursor-pointer hover:text-primary transition-colors"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Clear Filters */}
        <Button
          variant="outline"
          onClick={onClearFilters}
          className="w-full"
        >
          Clear All Filters
        </Button>
      </div>
    </aside>
  );
}
