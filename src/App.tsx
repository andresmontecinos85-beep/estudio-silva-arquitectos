import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { EditorialCursor } from './components/EditorialCursor';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { SiteStatusGate } from './components/SiteStatusGate';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { StudiesPage } from './pages/StudiesPage';
import { StudyDetailPage } from './pages/StudyDetailPage';
import { CATEGORY_FILTERS } from './data/projects';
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
            <Route
              path="/proyectos/casinos-hoteles-dreams-temuco-valdivia-y-punta-arenas"
              element={<Navigate to="/proyectos?categoria=hoteles" replace />}
            />
            <Route path="/proyectos/:slug" element={<ProjectDetailPage />} />
            <Route path="/estudios" element={<StudiesPage />} />
            <Route path="/estudios/:slug" element={<StudyDetailPage />} />
            {CATEGORY_FILTERS.map(({ key }) => (
              <Route
                key={key}
                path={`/servicios/${key}`}
                element={<Navigate to={`/proyectos?categoria=${key}`} replace />}
              />
            ))}
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SmoothScrollProvider>
      </BrowserRouter>
    </SiteStatusGate>
  );
}
