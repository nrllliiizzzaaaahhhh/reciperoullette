import heroImage from '@assets/generated_images/Kawaii_vegetables_hero_background_7dd6a6a4.png';

interface HeroSectionProps {
  onQuickAdd: (ingredient: string) => void;
}

const QUICK_INGREDIENTS = ["Chicken", "Pasta", "Tomatoes", "Eggs", "Rice"];

export function HeroSection({ onQuickAdd }: HeroSectionProps) {
  return (
    <div className="relative w-full min-h-[500px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative z-10 text-center px-4 py-16 max-w-4xl mx-auto">
        <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4" data-testid="text-hero-title">
          Let's cook!
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8" data-testid="text-hero-subtitle">
          Enter your ingredients — we'll do the thinking, you do the cooking!
        </p>

        <div className="flex flex-wrap gap-3 justify-center mt-8">
          <span className="text-white/80 text-sm self-center">Quick add:</span>
          {QUICK_INGREDIENTS.map((ingredient) => (
            <button
              key={ingredient}
              onClick={() => onQuickAdd(ingredient)}
              className="px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-full border border-white/30 hover-elevate active-elevate-2 transition-all"
              data-testid={`button-quick-add-${ingredient.toLowerCase()}`}
            >
              {ingredient}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
