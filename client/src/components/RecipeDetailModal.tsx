import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, CheckCircle2, XCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface RecipeDetailModalProps {
  recipe: {
    id: string;
    name: string;
    description: string;
    ingredients: string[];
    instructions: string[];
    cookingTime: number;
    servings: number;
    imageUrl: string;
    category: string;
  } | null;
  userIngredients: string[];
  isOpen: boolean;
  onClose: () => void;
}

export function RecipeDetailModal({
  recipe,
  userIngredients,
  isOpen,
  onClose,
}: RecipeDetailModalProps) {
  if (!recipe) return null;

  const hasIngredient = (ingredient: string) =>
    userIngredients.some((ui) => ui.toLowerCase() === ingredient.toLowerCase());

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] p-0 gap-0">
        <div className="grid md:grid-cols-5 h-full">
          <div className="md:col-span-3 relative">
            <img
              src={recipe.imageUrl}
              alt={recipe.name}
              className="w-full h-full object-cover md:rounded-l-lg"
            />
          </div>

          <ScrollArea className="md:col-span-2 h-[90vh]">
            <div className="p-8">
              <DialogHeader>
                <div className="flex items-start justify-between mb-2">
                  <DialogTitle className="font-serif text-3xl" data-testid="text-recipe-title">
                    {recipe.name}
                  </DialogTitle>
                </div>
              </DialogHeader>

              <p className="text-muted-foreground mb-4" data-testid="text-recipe-description">
                {recipe.description}
              </p>

              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2" data-testid="text-time">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <span>{recipe.cookingTime} min</span>
                </div>
                <div className="flex items-center gap-2" data-testid="text-servings">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span>{recipe.servings} servings</span>
                </div>
              </div>

              <Badge className="mb-6" data-testid="badge-category">
                {recipe.category}
              </Badge>

              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-4">Ingredients</h3>
                <div className="grid grid-cols-2 gap-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-2 p-2 rounded-md ${
                        hasIngredient(ingredient)
                          ? "bg-accent/30"
                          : "bg-destructive/10"
                      }`}
                      data-testid={`ingredient-item-${index}`}
                    >
                      {hasIngredient(ingredient) ? (
                        <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
                      ) : (
                        <XCircle className="h-4 w-4 text-destructive flex-shrink-0" />
                      )}
                      <span className="text-sm">{ingredient}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-4">Instructions</h3>
                <ol className="space-y-4">
                  {recipe.instructions.map((instruction, index) => (
                    <li
                      key={index}
                      className="flex gap-4"
                      data-testid={`instruction-${index}`}
                    >
                      <span className="font-bold text-primary flex-shrink-0">
                        {index + 1}.
                      </span>
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={() => console.log('Start cooking:', recipe.name)}
                data-testid="button-start-cooking"
              >
                Start Cooking
              </Button>
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
