import { RecipeDetailModal } from '../RecipeDetailModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import carbonaraImg from '@assets/stock_images/spaghetti_carbonara__be583739.jpg';

export default function RecipeDetailModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  const recipe = {
    id: "1",
    name: "Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and bacon",
    ingredients: ["Spaghetti", "Eggs", "Bacon", "Parmesan Cheese", "Black Pepper", "Salt"],
    instructions: [
      "Boil water and cook spaghetti according to package directions",
      "While pasta cooks, fry bacon until crispy",
      "Beat eggs with grated parmesan cheese",
      "Drain pasta and toss with bacon",
      "Remove from heat and quickly stir in egg mixture",
      "Season with black pepper and serve immediately"
    ],
    cookingTime: 20,
    servings: 4,
    imageUrl: carbonaraImg,
    category: "Italian"
  };

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>Open Recipe Detail</Button>
      <RecipeDetailModal
        recipe={recipe}
        userIngredients={["Spaghetti", "Eggs", "Parmesan Cheese"]}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
