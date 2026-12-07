import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { LoadingSpinner } from '@/components/feedback';
import { AppShell } from '@/components/layout';
import { ErrorBoundary, PreferencesProvider } from '@/providers';
import { HomePage } from '@/pages/HomePage';

const AssistantPage = lazy(() =>
  import('@/pages/AssistantPage').then((m) => ({ default: m.AssistantPage })),
);
const ExtensionsPage = lazy(() =>
  import('@/pages/ExtensionsPage').then((m) => ({ default: m.ExtensionsPage })),
);
const ExtensionSetupPage = lazy(() =>
  import('@/pages/ExtensionSetupPage').then((m) => ({ default: m.ExtensionSetupPage })),
);
const SettingsPage = lazy(() =>
  import('@/pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);
const PendingRoutePage = lazy(() =>
  import('@/pages/PendingRoutePage').then((m) => ({ default: m.PendingRoutePage })),
);

function RouteFallback() {
  return (
    <div className="cf-container py-16 flex justify-center">
      <LoadingSpinner />
    </div>
  );
}

export function AppRoutes() {
  return (
    <AppShell>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ASSISTANT} element={<AssistantPage />} />
          <Route path={ROUTES.EXTENSIONS} element={<ExtensionsPage />} />
          <Route path={ROUTES.EXTENSIONS_SETUP} element={<ExtensionSetupPage />} />
          <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />

          <Route path={ROUTES.REPORT} element={<PendingRoutePage routeKey="report" />} />
          <Route
            path={ROUTES.REPORT_REVIEW}
            element={<PendingRoutePage routeKey="reportReview" />}
          />
          <Route path={ROUTES.ACTION_PLAN} element={<PendingRoutePage routeKey="actionPlan" />} />
          <Route path={ROUTES.RESOURCES} element={<PendingRoutePage routeKey="resources" />} />
          <Route path={ROUTES.COMMUNITY} element={<PendingRoutePage routeKey="community" />} />
          <Route path={ROUTES.MY_REPORTS} element={<PendingRoutePage routeKey="myReports" />} />
          <Route path={ROUTES.HOW_IT_WORKS} element={<PendingRoutePage routeKey="howItWorks" />} />
          <Route path={ROUTES.SIGN_IN} element={<PendingRoutePage routeKey="signin" />} />
          <Route path={ROUTES.PRIVACY} element={<PendingRoutePage routeKey="privacy" />} />
          <Route path={ROUTES.ADMIN} element={<PendingRoutePage routeKey="admin" restricted />} />
          <Route path="*" element={<PendingRoutePage routeKey="notFound" />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <PreferencesProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </PreferencesProvider>
    </ErrorBoundary>
  );
}

export default App;
