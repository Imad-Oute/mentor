import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith("/dashboard") || location.pathname.startsWith("/app");
  const shouldShowNavbarFooter = !isDashboardRoute;

  return (
    <div className={`${isDashboardRoute ? "h-screen overflow-hidden" : "min-h-screen"} flex flex-col`}>
      {shouldShowNavbarFooter && <Navbar variant="marketing" />}
      <main className={`${isDashboardRoute ? "flex-1 overflow-hidden" : "flex-grow"}`}>
        {children}
      </main>
      {shouldShowNavbarFooter && <Footer />}
    </div>
  );
};

export default Layout;
