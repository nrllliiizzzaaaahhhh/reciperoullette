import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users } from "lucide-react";

interface RecipeCardProps {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  cookingTime: number;
  servings: number;
  imageUrl: string;
  matchPercentage: number;
  missingIngredients: string[];
  onClick: () => void;
}

export function RecipeCard({
  name,
  ingredients,
  cookingTime,
  servings,
  imageUrl,
  matchPercentage,
  missingIngredients,
  onClick,
}: RecipeCardProps) {
  const getMatchColor = (percentage: number) => {
    if (percentage >= 90) return "bg-green-500";
    if (percentage >= 70) return "bg-yellow-500";
    return "bg-orange-500";
  };

  return (
    <Card
      className="overflow-hidden cursor-pointer hover-elevate active-elevate-2 transition-all duration-150"
      onClick={onClick}
      data-testid={`card-recipe-${name.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="relative aspect-square">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div
          className={`absolute top-3 right-3 ${getMatchColor(matchPercentage)} text-white rounded-full w-16 h-16 flex items-center justify-center font-bold shadow-lg`}
          data-testid="badge-match-percentage"
        >
          {matchPercentage}%
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-serif font-semibold text-xl mb-2" data-testid="text-recipe-name">
          {name}
        </h3>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1" data-testid="text-cooking-time">
            <Clock className="h-4 w-4" />
            <span>{cookingTime} min</span>
          </div>
          <div className="flex items-center gap-1" data-testid="text-servings">
            <Users className="h-4 w-4" />
            <span>{servings} servings</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-2">
          {ingredients.slice(0, 3).map((ingredient) => (
            <Badge
              key={ingredient}
              variant="secondary"
              className="text-xs"
              data-testid={`ingredient-${ingredient.toLowerCase()}`}
            >
              {ingredient}
            </Badge>
          ))}
          {ingredients.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{ingredients.length - 3} more
            </Badge>
          )}
        </div>

        {missingIngredients.length > 0 && (
          <Badge variant="destructive" className="text-xs" data-testid="badge-missing-ingredients">
            Missing {missingIngredients.length} ingredient{missingIngredients.length !== 1 ? "s" : ""}
          </Badge>
        )}
      </div>
    </Card>
  );
}
