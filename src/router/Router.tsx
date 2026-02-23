// import
import type { RouteHandle } from '@/styler/types/route';
import { createBrowserRouter, Navigate, type RouteObject } from 'react-router-dom';

// pages
import BaseLayout from '@/components/layout/BaseLayout';
import CameraPage from '@/pages/camera/CameraPage';
import ChatbotPage from '@/pages/chatbot/ChatbotPage';
import ExploreRedirect from '@/pages/ExploreRedirect';
import IntroPage from '@/pages/IntroPage';
import NotFoundPage from '@/pages/NotFoundPage';
import DocentDetailPage from '@/pages/tours/DocentDetailPage';
import DocentsPage from '@/pages/tours/DocentsPage';
import TourIntroPage from '@/pages/tours/TourIntroPage';
import ToursPage from '@/pages/tours/ToursPage';

// styler pages
import { getDefaultMenuHref } from '@/styler/components/layouts/menu.config';
import StylerLayout from '@/styler/components/layouts/StylerLayout';
import StylerIntroEditor from '@/styler/pages/StylerIntroEditor';
import StylerToursPage from '@/styler/pages/toursPage';

type RouterBase = RouteObject & {
  children?: RouterBase[];
};

const defaultMenuHref = getDefaultMenuHref();

const PublicRouter: RouteObject[] = [
  {
    path: '/',
    element: <BaseLayout showNav={false} pageType="index" />,
    children: [
      { index: true, element: <IntroPage /> },
      { path: '*', element: <NotFoundPage /> },
      { path: '/not-found', element: <NotFoundPage /> },
    ],
  },
  {
    path: '/styler',
    element: <StylerLayout />,
    children: [
      { index: true, element: <Navigate to={defaultMenuHref} replace /> },
      {
        path: 'flow',
        handle: { meta: { title: 'User Flow', breadcrumb: 'User Flow' } } as RouteHandle,
        children: [
          {
            path: 'intro',
            element: <StylerIntroEditor />,
            handle: { meta: { title: 'Intro Page', breadcrumb: 'Intro Page' } } as RouteHandle,
          },
          {
            path: 'tours',
            element: <StylerToursPage />,
            handle: { meta: { title: 'Tours Page', breadcrumb: 'Tours Page' } } as RouteHandle,
          },
        ],
      },
    ],
  },
];

const PrivateRouter: RouterBase[] = [
  {
    path: '/',
    element: <BaseLayout showNav={false} />,
    children: [
      { path: '/tours', element: <ToursPage /> },
      { path: '/tours/:tourId', element: <TourIntroPage /> },
      { path: '/camera', element: <CameraPage /> },
      { path: '/explore/:docentId', element: <ExploreRedirect /> },
    ],
  },
  {
    path: '/',
    element: <BaseLayout showNav={true} prevHref="/tours" pageType="docents" />,
    children: [{ path: '/tours/:tourId/docents', element: <DocentsPage /> }],
  },
  {
    path: '/',
    element: <BaseLayout showNav={true} prevHref="/tours/:tourId/docents" pageType="details" />,
    children: [{ path: '/tours/:tourId/docents/:docentId', element: <DocentDetailPage /> }],
  },
  {
    path: '/',
    element: <BaseLayout showNav={true} prevHref="-1" pageType="chatbot" />,
    children: [{ path: '/chatbot', element: <ChatbotPage /> }],
  },
];

export const router = createBrowserRouter([...PublicRouter, ...PrivateRouter]);
