import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const COMMON_INGREDIENTS = [
  "Chicken", "Pasta", "Tomatoes", "Onion", "Garlic", "Olive Oil",
  "Salt", "Pepper", "Cheese", "Eggs", "Flour", "Butter",
  "Rice", "Potatoes", "Carrots", "Broccoli", "Spinach", "Mushrooms",
  "Beef", "Pork", "Fish", "Milk", "Cream", "Basil", "Oregano"
];

interface IngredientInputProps {
  selectedIngredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
}

export function IngredientInput({ selectedIngredients, onIngredientsChange }: IngredientInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredSuggestions = COMMON_INGREDIENTS.filter(
    (ingredient) =>
      ingredient.toLowerCase().includes(inputValue.toLowerCase()) &&
      !selectedIngredients.includes(ingredient)
  );

  const addIngredient = (ingredient: string) => {
    if (ingredient && !selectedIngredients.includes(ingredient)) {
      onIngredientsChange([...selectedIngredients, ingredient]);
      setInputValue("");
      setShowSuggestions(false);
    }
  };

  const removeIngredient = (ingredient: string) => {
    onIngredientsChange(selectedIngredients.filter((i) => i !== ingredient));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault();
      addIngredient(inputValue.trim());
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search ingredients..."
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            onKeyDown={handleKeyDown}
            className="pl-12 h-14 text-lg rounded-2xl shadow-xl border-2"
            data-testid="input-ingredient-search"
          />
        </div>

        {showSuggestions && filteredSuggestions.length > 0 && inputValue && (
          <div className="absolute z-50 w-full mt-2 bg-popover border border-popover-border rounded-xl shadow-lg max-h-60 overflow-y-auto">
            {filteredSuggestions.slice(0, 8).map((ingredient) => (
              <button
                key={ingredient}
                onClick={() => addIngredient(ingredient)}
                className="w-full px-4 py-3 text-left hover-elevate active-elevate-2 first:rounded-t-xl last:rounded-b-xl"
                data-testid={`suggestion-${ingredient.toLowerCase()}`}
              >
                {ingredient}
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedIngredients.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-muted-foreground" data-testid="text-ingredient-count">
              {selectedIngredients.length} ingredient{selectedIngredients.length !== 1 ? "s" : ""} added
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onIngredientsChange([])}
              data-testid="button-clear-all"
            >
              Clear all
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedIngredients.map((ingredient) => (
              <Badge
                key={ingredient}
                variant="secondary"
                className="px-3 py-2 text-sm bg-accent text-accent-foreground hover-elevate"
                data-testid={`badge-ingredient-${ingredient.toLowerCase()}`}
              >
                {ingredient}
                <button
                  onClick={() => removeIngredient(ingredient)}
                  className="ml-2 hover-elevate rounded-full"
                  data-testid={`button-remove-${ingredient.toLowerCase()}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
