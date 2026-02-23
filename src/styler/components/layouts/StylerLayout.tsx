import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { cn } from '@/lib/utils';
import { Columns } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import RouteBreadcrumbs from '../navigation/RouteBreadcrumbs';

export default function StylerLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="bg-background flex min-h-screen">
      {/* 데스크탑 사이드바 */}
      <div className={cn('hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col', isSidebarOpen ? 'lg:w-64' : 'lg:w-16')}>
        <Sidebar collapsed={!isSidebarOpen} />
      </div>

      {/* 모바일 사이드바 오버레이 */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="bg-background/75 fixed inset-0" onClick={() => setIsMobileSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 flex w-64 flex-col">
            <Sidebar />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col">
        {/* 상단 바 */}
        <div className="border-border bg-background sticky top-0 z-50 h-[50px] border-b px-3 py-0 lg:px-4 lg:py-0">
          <div className="flex h-full items-center justify-between">
            <div className="flex items-center gap-2">
              {/* 데스크톱 토글 */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="hover:bg-accent hover:text-foreground hidden cursor-pointer focus:ring-0 focus:ring-offset-0 focus:outline-none lg:flex"
              >
                <Columns className="h-4 w-4" />
              </Button>

              {/* 모바일 토글 */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                className="hover:bg-accent hover:text-foreground flex cursor-pointer focus:ring-0 focus:ring-offset-0 focus:outline-none lg:hidden"
              >
                <Columns className="h-4 w-4" />
              </Button>

              <RouteBreadcrumbs hideRoot listClassName="text-[12px]" />
            </div>
            <div className="scale-95" />
          </div>
        </div>

        {/* 페이지 콘텐츠 */}
        <main className="bg-background flex-1">
          <div className="px-4 py-4 lg:px-6 lg:py-6" style={{ height: 'calc(100vh - 50px)' }}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
