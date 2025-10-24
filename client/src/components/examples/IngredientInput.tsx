import { IngredientInput } from '../IngredientInput';
import { useState } from 'react';

export default function IngredientInputExample() {
  const [ingredients, setIngredients] = useState<string[]>(['Chicken', 'Tomatoes', 'Basil']);

  return (
    <div className="p-8">
      <IngredientInput
        selectedIngredients={ingredients}
        onIngredientsChange={setIngredients}
      />
    </div>
  );
}
