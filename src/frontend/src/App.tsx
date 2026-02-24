import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import SiteLayout from './components/SiteLayout';
import HomePage from './pages/HomePage';
import PhotoGalleryPage from './pages/PhotoGalleryPage';
import MultimediaVideoPage from './pages/MultimediaVideoPage';
import FeedbackPage from './pages/FeedbackPage';
import StatisticsPage from './pages/StatisticsPage';
import ReflexivePiecePage from './pages/ReflexivePiecePage';
import AboutUsPage from './pages/AboutUsPage';

const rootRoute = createRootRoute({
  component: SiteLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const photoGalleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/gallery',
  component: PhotoGalleryPage,
});

const multimediaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/multimedia',
  component: MultimediaVideoPage,
});

const feedbackRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/feedback',
  component: FeedbackPage,
});

const statisticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/statistics',
  component: StatisticsPage,
});

const reflexiveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reflexive',
  component: ReflexivePiecePage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutUsPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  photoGalleryRoute,
  multimediaRoute,
  feedbackRoute,
  statisticsRoute,
  reflexiveRoute,
  aboutRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
