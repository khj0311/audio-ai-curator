import { cn } from '@/lib/utils';
import * as React from 'react';

// type ImageRatio = 'vertical' | 'horizontal' | 'square';

// const ratioClassName: Record<ImageRatio, string> = {
//   vertical: 'h-auto w-full',
//   horizontal: 'h-full w-auto',
//   square: 'h-full w-full',
// };

type ImageProps = React.ComponentProps<'img'>;

// const getImageRatio = (imageSrc: string) =>
//   new Promise<ImageRatio>((resolve, reject) => {
//     const image = new window.Image();

//     image.onload = () => {
//       if (image.naturalWidth > image.naturalHeight) {
//         resolve('horizontal');
//       } else if (image.naturalWidth < image.naturalHeight) {
//         resolve('vertical');
//       } else {
//         resolve('square');
//       }
//     };

//     image.onerror = (error) => reject(error);
//     image.onabort = () => reject(new Error('Image loading aborted'));
//     image.src = imageSrc;
//   });

export const Photo = React.forwardRef<HTMLImageElement, ImageProps>(({ className, src, alt = '', ...props }, ref) => {
  // const [ratio, setRatio] = React.useState<ImageRatio>('square');

  // React.useEffect(() => {
  //   if (!src) {
  //     setRatio('square');
  //     return;
  //   }

  //   let cancelled = false;

  //   getImageRatio(src as string)
  //     .then((next) => {
  //       if (!cancelled) setRatio(next);
  //     })
  //     .catch(() => {
  //       if (!cancelled) setRatio('square');
  //     });

  //   return () => {
  //     cancelled = true;
  //   };
  // }, [src]);

  return <img ref={ref} src={src} alt={alt} className={cn('h-full w-full object-cover', className)} {...props} />;
  // return <img ref={ref} src={src} alt={alt} className={cn('object-cover', ratioClassName[ratio], className)} {...props} />;
});
