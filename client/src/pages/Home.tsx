import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { HeroSection } from "@/components/HeroSection";
import { IngredientInput } from "@/components/IngredientInput";
import { FilterBar } from "@/components/FilterBar";
import { RecipeCard } from "@/components/RecipeCard";
import { RecipeDetailModal } from "@/components/RecipeDetailModal";
import { EmptyState } from "@/components/EmptyState";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Recipe } from "@shared/schema";

export default function Home() {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("match");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: recipes = [], isLoading } = useQuery<Recipe[]>({
    queryKey: ["/api/recipes"],
  });

  const handleQuickAdd = (ingredient: string) => {
    if (!selectedIngredients.includes(ingredient)) {
      setSelectedIngredients([...selectedIngredients, ingredient]);
    }
  };

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
  };

  const calculateMatchPercentage = (recipeIngredients: string[]) => {
    if (selectedIngredients.length === 0) return 100;
    const matchCount = recipeIngredients.filter((ingredient) =>
      selectedIngredients.some(
        (selected) => selected.toLowerCase() === ingredient.toLowerCase()
      )
    ).length;
    return Math.round((matchCount / recipeIngredients.length) * 100);
  };

  const getMissingIngredients = (recipeIngredients: string[]) => {
    return recipeIngredients.filter(
      (ingredient) =>
        !selectedIngredients.some(
          (selected) => selected.toLowerCase() === ingredient.toLowerCase()
        )
    );
  };

  const recipesWithMatch = recipes.map((recipe) => ({
    ...recipe,
    matchPercentage: calculateMatchPercentage(recipe.ingredients),
    missingIngredients: getMissingIngredients(recipe.ingredients),
  }));

  const sortedRecipes = [...recipesWithMatch].sort((a, b) => {
    if (sortBy === "match") return b.matchPercentage - a.matchPercentage;
    if (sortBy === "time") return a.cookingTime - b.cookingTime;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  const handleRecipeClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="font-serif text-2xl font-bold text-primary" data-testid="text-app-title">
            easycook
          </h1>
          <ThemeToggle />
        </div>
      </header>

      <HeroSection onQuickAdd={handleQuickAdd} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <IngredientInput
          selectedIngredients={selectedIngredients}
          onIngredientsChange={setSelectedIngredients}
        />
      </div>

      {isLoading ? (
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <p className="text-muted-foreground">Loading recipes...</p>
        </div>
      ) : selectedIngredients.length === 0 ? (
        <EmptyState type="no-ingredients" />
      ) : (
        <>
          <FilterBar
            sortBy={sortBy}
            onSortChange={setSortBy}
            selectedFilters={selectedFilters}
            onFilterToggle={toggleFilter}
          />

          <div className="max-w-7xl mx-auto px-4 py-8">
            {sortedRecipes.length === 0 ? (
              <EmptyState type="no-recipes" />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedRecipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    {...recipe}
                    onClick={() => handleRecipeClick(recipe)}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <RecipeDetailModal
        recipe={selectedRecipe}
        userIngredients={selectedIngredients}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
