import { Outlet, useRouterState } from "@tanstack/react-router";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function SiteLayout() {
  const content = useSiteContent();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SiteNav />
      <main className="flex-1">
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <SiteFooter content={content} />
    </div>
  );
}