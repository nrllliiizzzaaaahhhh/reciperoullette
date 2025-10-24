import { RecipeCard } from '../RecipeCard';
import carbonaraImg from '@assets/stock_images/spaghetti_carbonara__be583739.jpg';

export default function RecipeCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <RecipeCard
        id="1"
        name="Spaghetti Carbonara"
        description="Classic Italian pasta dish"
        ingredients={["Pasta", "Eggs", "Bacon", "Parmesan", "Black Pepper"]}
        cookingTime={20}
        servings={4}
        imageUrl={carbonaraImg}
        matchPercentage={85}
        missingIngredients={["Bacon"]}
        onClick={() => console.log('Recipe clicked')}
      />
    </div>
  );
}
