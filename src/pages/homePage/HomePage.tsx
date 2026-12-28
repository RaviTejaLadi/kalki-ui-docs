import { HeroSection } from './HeroSection';
import { FeaturesSection } from './FeaturesSection';
import { FooterSection } from './FooterSection';
import ComponentCategoriesSection from './ComponentCategoriesSection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ComponentCategoriesSection />
      <FeaturesSection />
      <FooterSection />
    </div>
  );
}
