import { HeroSection } from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection onQuickAdd={(ingredient) => console.log('Quick add:', ingredient)} />
  );
}
