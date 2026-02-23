import { cn } from '@/lib/utils';

export function TypographyP(props: React.ComponentProps<'p'>) {
  return (
    <p {...props} className={cn('leading-6 wrap-break-word whitespace-normal not-first:mt-4', props.className)}>
      {props.children}
    </p>
  );
}

export function TypographyLink(props: React.ComponentProps<'a'>) {
  return (
    <a className={cn('wrap-break-word whitespace-normal text-[#006BEA]', props.className)} href={props.href} target="_blank">
      {props.children}
    </a>
  );
}
