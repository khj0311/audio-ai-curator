export type RouteMeta = {
  // Display title for page header/breadcrumbs
  title?: string;
  // Optional custom breadcrumb label (can differ from title)
  breadcrumb?: string;
  // SEO/document title override; falls back to title
  documentTitle?: string;
  // Optional description for SEO or layouts
  description?: string;
  // Optional access control hints
  requireAuth?: boolean;
  roles?: string[];
  // Room for future extension (icons, actions, etc.)
  [key: string]: unknown;
};

// Place meta under route.handle to keep router-level concerns co-located
export type RouteHandle = {
  meta?: RouteMeta;
  // Backward-compat for existing handle fields (title/breadcrumb)
  title?: string;
  breadcrumb?: string;
};
