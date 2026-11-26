import { HeroSection } from './HeroSection';
import { FooterSection } from './FooterSection';
import ComponentCategoriesSection from './ComponentCategoriesSection';

export default function Home() {
  return (
    <div>
      <HeroSection />

      <ComponentCategoriesSection />
      <FooterSection />
    </div>
  );
}
