import { ChefHat, Search } from "lucide-react";

interface EmptyStateProps {
  type: "no-ingredients" | "no-recipes";
  onAction?: () => void;
}

export function EmptyState({ type }: EmptyStateProps) {
  if (type === "no-ingredients") {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4" data-testid="empty-state-no-ingredients">
        <ChefHat className="h-24 w-24 text-muted-foreground/40 mb-6" />
        <h3 className="text-2xl font-serif font-semibold mb-2">No Ingredients Yet</h3>
        <p className="text-muted-foreground text-center max-w-md">
          Start by adding ingredients you have at home. We'll show you amazing recipes you can make!
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-24 px-4" data-testid="empty-state-no-recipes">
      <Search className="h-24 w-24 text-muted-foreground/40 mb-6" />
      <h3 className="text-2xl font-serif font-semibold mb-2">No Recipes Found</h3>
      <p className="text-muted-foreground text-center max-w-md">
        We couldn't find recipes matching your ingredients and filters. Try adding more ingredients or removing some filters.
      </p>
    </div>
  );
}
