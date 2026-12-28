import { Image } from 'kalki-ui';
import { sampleDog1, sampleDog4 } from '@/assets/samples';

export const ImagePreviews = {
  basic: (
    <div className="flex items-center gap-3">
      <Image src={sampleDog1} alt="Rounded preview" width={56} height={56} variant="rounded" />
      <Image src={sampleDog4} alt="Circle preview" width={56} height={56} variant="circle" />
    </div>
  ),
};
