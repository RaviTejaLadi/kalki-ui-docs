import { Gallery, GalleryImage } from 'kalki-ui';
import { sampleDog1, sampleDog2, sampleDog3 } from '@/assets/samples';

export const GalleryPreviews = {
  basic: (
    <Gallery pattern="compact" className="w-full max-w-[220px] grid-cols-3 md:grid-cols-3 lg:grid-cols-3">
      <GalleryImage src={sampleDog1} alt="Gallery 1" />
      <GalleryImage src={sampleDog2} alt="Gallery 2" />
      <GalleryImage src={sampleDog3} alt="Gallery 3" />
    </Gallery>
  ),
};
