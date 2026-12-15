import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import Taskbar from "./Taskbar";
import { DesktopProvider } from "./Desktop";
import PageTransition from "./PageTransition";

function Layout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();

  return (
    <MotionConfig reducedMotion="user">
      <DesktopProvider>
        <Header />
        <main>
          {/* No fade-in on first load: the page is already there, pre-rendered */}
          <AnimatePresence
            initial={false}
            mode="wait"
            onExitComplete={() => window.scrollTo(0, 0)}
          >
            <PageTransition key={pathname}>{outlet}</PageTransition>
          </AnimatePresence>
        </main>
        <Footer />
        {/* keeps the footer clear of the taskbar */}
        <div style={{ height: "var(--taskbar-height)" }} />
        <Taskbar />
      </DesktopProvider>
    </MotionConfig>
  );
}

export default Layout;
