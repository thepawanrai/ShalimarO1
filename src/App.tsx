import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { ComparisonProvider } from './components/ComparisonContext.tsx';
import { ComparisonTray } from './components/ComparisonTray.tsx';
import { EnquiryModal } from './components/EnquiryModal.tsx';
import { FloatingActionDock } from './components/FloatingActionDock.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { AdminLeadsPage } from './pages/AdminLeadsPage.tsx';
import { ClubOnePage } from './pages/ClubOnePage.tsx';
import { ComparePage } from './pages/ComparePage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { FinderPage } from './pages/FinderPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';
import { ProjectDetailPage } from './pages/ProjectDetailPage.tsx';
import { initAnalytics, trackEvent } from './utils/analytics.ts';
import { captureUtmFromUrl } from './utils/utm.ts';

function RouteEffects() {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    captureUtmFromUrl();
    trackEvent('page_view', { page_path: pathname });
  }, [pathname, search]);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const [selectedProjectForEnquiry, setSelectedProjectForEnquiry] = useState(
    'Shalimar OneWorld Township (General)'
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProject, setModalProject] = useState(
    'Shalimar OneWorld Township (General)'
  );
  const [modalMode, setModalMode] = useState<'enquiry' | 'site-visit'>('enquiry');
  const location = useLocation();

  const openEnquiryModal = (
    projectName = 'Shalimar OneWorld Township (General)',
    mode: 'enquiry' | 'site-visit' = 'enquiry'
  ) => {
    setSelectedProjectForEnquiry(projectName);
    setModalProject(projectName);
    setModalMode(mode);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2C2E35]">
      <RouteEffects />
      <Header onEnquireClick={(p) => openEnquiryModal(p, 'enquiry')} />
      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                selectedProjectForEnquiry={selectedProjectForEnquiry}
                onSelectProjectForEnquiry={setSelectedProjectForEnquiry}
                onOpenEnquiryModal={openEnquiryModal}
              />
            }
          />
          <Route
            path="/projects/:slug"
            element={<ProjectDetailPage onOpenEnquiryModal={openEnquiryModal} />}
          />
          <Route path="/club-one" element={<ClubOnePage />} />
          <Route
            path="/compare"
            element={
              <ComparePage
                onEnquireProjects={(names) => openEnquiryModal(names, 'enquiry')}
              />
            }
          />
          <Route path="/finder" element={<FinderPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin/leads" element={<AdminLeadsPage />} />
          <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
          <Route
            path="/terms-and-conditions"
            element={<LegalPage mode="terms" />}
          />
          <Route path="/disclaimer" element={<LegalPage mode="disclaimer" />} />
          <Route
            path="*"
            element={
              <HomePage
                selectedProjectForEnquiry={selectedProjectForEnquiry}
                onSelectProjectForEnquiry={setSelectedProjectForEnquiry}
                onOpenEnquiryModal={openEnquiryModal}
              />
            }
          />
        </Routes>
      </div>
      <Footer />
      <ComparisonTray
        onEnquireSelected={(names) => openEnquiryModal(names, 'enquiry')}
      />
      <FloatingActionDock
        hidden={modalOpen}
        onOpenEnquiryModal={openEnquiryModal}
      />
      <EnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProject={modalProject}
        mode={modalMode}
        sourcePage={location.pathname}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ComparisonProvider>
        <AppShell />
      </ComparisonProvider>
    </BrowserRouter>
  );
}
