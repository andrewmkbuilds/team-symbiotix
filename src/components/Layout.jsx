import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollProgress from "./ScrollProgress";
import MobileTabBar from "./MobileTabBar";

export default function Layout() {
  const location = useLocation();

  // The Flood Response Console runs as a full-screen standalone view with its
  // own header (brand, module tabs, Guided Demo, status strip). Hide the site
  // chrome there so the two headers never compete for the top of the screen.
  const isConsoleRoute = location.pathname === "/live-console";

  return (
    <div className={`flex min-h-screen flex-col overflow-x-hidden bg-background ${isConsoleRoute ? "" : "safe-x"}`}>
      {!isConsoleRoute && <ScrollProgress />}
      {!isConsoleRoute && <Navbar />}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: isConsoleRoute ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      {!isConsoleRoute && <Footer />}
      {!isConsoleRoute && <MobileTabBar />}
    </div>
  );
}