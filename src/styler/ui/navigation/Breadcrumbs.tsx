import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import { forwardRef, Fragment, type ComponentPropsWithoutRef, type ComponentProps } from 'react';

const breadcrumbsStyle = {
  list: { base: 'flex flex-wrap items-center gap-1.5 break-words text-sm text-gray-600 dark:text-gray-400 sm:gap-2.5' },
  item: { base: 'inline-flex items-center gap-1.5' },
  link: { base: cn('transition-colors hover:text-gray-900 dark:hover:text-gray-100') },
  page: { base: cn('font-normal text-gray-900 dark:text-gray-100') },
  separator: { base: cn('text-gray-400 dark:text-gray-600 [&>svg]:h-3.5 [&>svg]:w-3.5') },
} as const;

export const Breadcrumbs = forwardRef<HTMLElement, ComponentPropsWithoutRef<'nav'>>(function BreadCrumbs({ ...props }, ref) {
  return <nav ref={ref} aria-label="breadcrumbs" {...props} />;
});

export const BreadcrumbsList = forwardRef<HTMLOListElement, ComponentPropsWithoutRef<'ol'>>(function BreadcrumbsList(
  { className, ...props },
  ref,
) {
  return <ol ref={ref} className={cn(breadcrumbsStyle.list.base, className)} {...props} />;
});

export const BreadcrumbsItem = forwardRef<HTMLLIElement, ComponentPropsWithoutRef<'li'>>(function BreadcrumbsItem(
  { className, ...props },
  ref,
) {
  return <li ref={ref} className={cn(breadcrumbsStyle.item.base, className)} {...props} />;
});

export const BreadcrumbsLink = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<'a'> & { asChild?: boolean }>(
  function BreadcrumbsLink({ className, asChild, ...props }, ref) {
    if (asChild) {
      return <Fragment>{props.children}</Fragment>;
    }
    return <a ref={ref} className={cn(breadcrumbsStyle.link.base, className)} {...props} />;
  },
);

export const BreadcrumbsPage = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<'span'>>(function BreadcrumbsPage(
  { className, ...props },
  ref,
) {
  return <span ref={ref} className={cn(breadcrumbsStyle.page.base, className)} {...props} />;
});

export const BreadcrumbsSeparator = ({ children, className, ...props }: ComponentProps<'li'>) => (
  <li role="presentation" aria-hidden="true" className={cn(breadcrumbsStyle.separator.base, className)} {...props}>
    {children ?? <ChevronRight />}
  </li>
);

// named exports already declared above
