import novaLogo from '@/assets/svgs/nova-logo.svg';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';
import { useState, type HTMLAttributes } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { StylerMenuGroups, type MenuGroup, type MenuGroupItem, type MenuLinkItem } from './menu.config';
import { DropdownMenu, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface SidebarProps extends HTMLAttributes<HTMLDivElement> {
  collapsed?: boolean;
}

export default function Sidebar(props: SidebarProps) {
  const { collapsed, className } = props;
  const location = useLocation();

  const [openSections, setOpenSections] = useState<Record<string, boolean>>(() => {
    const entries: [string, boolean][] = [];
    StylerMenuGroups.map((group) => {
      if ('items' in group) {
        entries.push([group.name, true]);
      }
    });
    return Object.fromEntries(entries);
  });

  const toggleSection = (title: string) => setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));

  const isActiveRoute = (path: string) => {
    const current = location.pathname;
    return current === path || current.startsWith(path + '/');
  };

  const isSectionActive = (items: MenuGroup[]) => {
    return items.some((i) => 'href' in i && isActiveRoute(i.href));
  };

  const isItemActive = (path?: string) => {
    if (!path) return false;
    return path === location.pathname || location.pathname.startsWith(path + '/');
  };

  // 1차 메뉴 렌더링
  const renderDepth1Menu = (depth1Item: MenuGroupItem | MenuLinkItem) => {
    const isOpened = openSections[depth1Item.name];
    const Icon = depth1Item.icon;

    if (collapsed) {
      if ('items' in depth1Item && depth1Item.items.length > 0) {
        return (
          <DropdownMenu key={`${depth1Item.name}`}>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={cn(
                  styles.depth1Item,
                  'flex flex-col items-center justify-center',
                  isSectionActive(depth1Item.items)
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <span className="flex min-w-0 items-center gap-2">{Icon && <Icon className="h-4 w-4 shrink-0" />}</span>
              </button>
            </DropdownMenuTrigger>
          </DropdownMenu>
        );
      }
    }

    if ('href' in depth1Item) {
      return (
        <Link key={`${depth1Item.name}`} to={depth1Item.href} className={cn(styles.depth1Item)}>
          <span className="flex min-w-0 items-center gap-2">
            {Icon && <Icon className="h-4 w-4 shrink-0" />}
            {!collapsed && <span className="truncate">{depth1Item.name}</span>}
          </span>
        </Link>
      );
    } else if ('items' in depth1Item && depth1Item.items.length > 0) {
      return (
        <div key={`${depth1Item.name}`}>
          <button
            type="button"
            onClick={() => toggleSection(depth1Item.name)}
            className={cn(styles.depth1Item, collapsed ? 'flex flex-col items-center' : '')}
          >
            <span className="flex min-w-0 items-center gap-2">
              {Icon && <Icon className="h-4 w-4 shrink-0" />}
              <span className="truncate">{depth1Item.name}</span>
            </span>
            <span className="flex items-center gap-2">
              <ChevronDown className={cn('h-4 w-4 transition-transform', isOpened ? 'rotate-0' : '-rotate-90')} />
            </span>
          </button>

          {isOpened && (
            <div className="border-border mt-1 ml-5 border-l">
              <div className="ml-3 flex flex-col items-start space-y-0.5">{depth1Item.items.map((item) => renderExpandedChild(item))}</div>
            </div>
          )}
        </div>
      );
    } else {
      return <></>;
    }
  };

  // 그룹 메뉴가 확장되었을 경우 2차 메뉴를 인라인 트리로 제공
  const renderExpandedChild = (item: MenuGroup) => {
    const href = 'href' in item ? item.href : undefined;
    const isActive = isItemActive(href);

    return (
      <Link
        key={item.name}
        to={href ? href : '/styler'}
        className={cn(
          'flex w-full min-w-0 items-center justify-between rounded-lg py-1.5 pr-3 pl-3 text-xs transition-colors',
          href && isActive
            ? 'bg-accent text-accent-foreground font-medium'
            : 'text-secondary-foreground hover:bg-accent hover:text-foreground',
        )}
      >
        <span>{item.name}</span>
      </Link>
    );
  };

  const styles = {
    depth1Item:
      'text-secondary-foreground flex w-full items-center justify-between truncate rounded-lg px-3 py-2 text-sm transition-colors text-secondary-foreground hover:bg-accent hover:text-foreground min-h-9 cursor-pointer',
  };

  return (
    <div
      className={cn(
        'font-head border-border bg-background flex h-screen flex-col overflow-hidden border-r',
        collapsed ? 'items-start' : '',
        className,
      )}
    >
      {/* Logo */}
      <div className="px-5 py-3">
        <div className="flex items-center justify-between">
          <div className="flex min-w-0 items-center gap-2">
            <img src={novaLogo} alt="Nova Docent logo" className="h-6 w-6 shrink-0" />
            {!collapsed && <span className="text-foreground truncate font-semibold">Docent Styler</span>}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={cn('flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-2 py-4')}>
        {StylerMenuGroups.map((group) => renderDepth1Menu(group))}
      </nav>
    </div>
  );
}
