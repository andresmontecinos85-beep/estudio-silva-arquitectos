import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { EditorialCursor } from './components/EditorialCursor';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { SiteStatusGate } from './components/SiteStatusGate';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <SiteStatusGate>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <SmoothScrollProvider>
          <EditorialCursor />
          <Navbar />
          <WhatsAppFloat />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/proyectos" element={<PortfolioPage />} />
            <Route path="/proyectos/:slug" element={<ProjectDetailPage />} />
            <Route path="/servicios/:slug" element={<ServiceDetailPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SmoothScrollProvider>
      </BrowserRouter>
    </SiteStatusGate>
  );
}
