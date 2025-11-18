import { createRootRoute, Outlet } from '@tanstack/react-router';
import { Header } from '@/components/header';
import { AppSidebar, SidebarProvider } from '@/components/sidebar';

const Root = () => {
  return (
    <div className="flex min-h-screen">
      <SidebarProvider>
        <AppSidebar />
        {/* Main content area */}
        <main className="flex-1">
          <Header />
          <div className="w-full block pt-10 md:pt-11 px-5 md:px-5 lg:px-34">
            <Outlet />
          </div>
        </main>
      </SidebarProvider>
    </div>
  );
};

export const Route = createRootRoute({
  component: Root,
});
