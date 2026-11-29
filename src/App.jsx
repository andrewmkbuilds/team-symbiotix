import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Team from '@/pages/Team';
import Innovation from '@/pages/Innovation';
import RobotGame from '@/pages/RobotGame';
import RobotDesign from '@/pages/RobotDesign';
import Journey from '@/pages/Journey';
import Gallery from '@/pages/Gallery';
import Resources from '@/pages/Resources';
import Contact from '@/pages/Contact';
import LiveConsole from '@/pages/LiveConsole';
import ResearchDetail from '@/pages/ResearchDetail';
import ProjectDetail from '@/pages/ProjectDetail';
import Sponsors from '@/pages/Sponsors';
import Legal from '@/pages/Legal';
import Verification from '@/pages/Verification';
import PageNotFound from './lib/PageNotFound';

// Public marketing site: every route below is open to everyone.
// There are no accounts, no team dashboard, and no admin screens.
const SiteRoutes = () => {
  const { isLoadingAuth } = useAuth();

  if (isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-secondary border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/team" element={<Team />} />
        {/* Merged pages — old routes keep working */}
        <Route path="/about" element={<Navigate to="/team" replace />} />
        <Route path="/research" element={<Navigate to="/innovation" replace />} />
        <Route path="/projects" element={<Navigate to="/innovation" replace />} />
        <Route path="/achievements" element={<Navigate to="/journey" replace />} />
        <Route path="/news" element={<Navigate to="/journey" replace />} />
        <Route path="/research/:id" element={<ResearchDetail />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/news/:id" element={<Navigate to="/journey" replace />} />
        <Route path="/events/:id" element={<Navigate to="/journey" replace />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/sponsors" element={<Sponsors />} />
        <Route path="/timeline" element={<Navigate to="/journey" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Legal />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/innovation" element={<Innovation />} />
        <Route path="/robot-game" element={<RobotGame />} />
        <Route path="/robot-design" element={<RobotDesign />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/live-console" element={<LiveConsole />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <SiteRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App