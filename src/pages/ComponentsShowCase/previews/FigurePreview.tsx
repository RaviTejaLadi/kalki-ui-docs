import { Figure, FigureCaption, FigureImage } from 'kalki-ui';
import { sampleDog3 } from '@/assets/samples';

export const FigurePreviews = {
  basic: (
    <Figure className="w-36">
      <FigureImage src={sampleDog3} alt="Figure preview" className="aspect-[4/3] w-full object-cover" />
      <FigureCaption>Caption text</FigureCaption>
    </Figure>
  ),
};
