import { ActivityIcon, BotIcon, QrCodeIcon, type LucideIcon } from 'lucide-react';

export type MenuLinkItem = { name: string; href: string; icon?: LucideIcon };
export type MenuGroupItem = { name: string; items: MenuLinkItem[]; icon?: LucideIcon };
export type MenuGroup = MenuGroupItem | MenuLinkItem;

export const StylerMenuGroups: MenuGroup[] = [
  {
    name: 'User Flow',
    icon: ActivityIcon,
    items: [
      { name: 'Intro Page', href: '/styler/flow/intro' },
      { name: 'Tours Page', href: '/styler/flow/tours' },
      { name: 'Tour Intro Page', href: '/styler/flow/tour-intro' },
      { name: 'Tour Guide Page', href: '/styler/flow/tour-guide' },
      { name: 'Tour Start Page', href: '/styler/flow/tour-start' },
      { name: 'Docents Page', href: '/styler/flow/docents' },
      { name: 'Docent Details Page', href: '/styler/flow/details' },
    ],
  },
  {
    name: 'QR Scanner Page',
    icon: QrCodeIcon,
    href: '/styler/camera',
  },
  {
    name: 'Chatbot Page',
    icon: BotIcon,
    href: '/styler/chatbot',
  },
];

const findFirstChildHref = (children: MenuGroup[]) => children.find((child): child is MenuLinkItem => 'href' in child)?.href;

export const getDefaultMenuHref = () => {
  for (const group of StylerMenuGroups) {
    if ('items' in group) {
      for (const item of group.items) {
        if ('href' in item) return item.href;
        if ('items' in item) {
          const href = findFirstChildHref(item);
          if (href) return href;
        }
      }
    }
  }
  return '/';
};
