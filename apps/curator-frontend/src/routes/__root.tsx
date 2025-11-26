import { createRootRoute, Outlet } from '@tanstack/react-router';
import { Header } from '@/components/header';
import { RouteGuard } from '@/components/route-guard';
import { AppSidebar, SidebarProvider } from '@/components/sidebar';

const Root = () => {
  return (
    <RouteGuard>
      <div className="flex min-h-screen max-w-full">
        <SidebarProvider>
          <AppSidebar />
          {/* Main content area */}
          <main className="flex-1">
            <Header />
            <div className="justify-center items-center w-full flex pt-10 md:pt-11 px-5 md:px-0 pb-4.5">
              <Outlet />
            </div>
          </main>
        </SidebarProvider>
      </div>
    </RouteGuard>
  );
};

export const Route = createRootRoute({
  component: Root,
});
