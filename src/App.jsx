import React, { useEffect, useLayoutEffect, lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import { trackPage } from "./analytics/events.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFab from "./components/WhatsAppFab.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import BackgroundInk from "./components/BackgroundInk.jsx";
import SiteSEO from "./components/SiteSEO.jsx";

// Páginas — lazy loaded (cada una en su propio chunk)
const Home            = lazy(() => import("./pages/Home.jsx"));
const Testimonios     = lazy(() => import("./pages/Testimonios.jsx"));
const FAQ             = lazy(() => import("./pages/FAQ.jsx"));
const Ubicacion       = lazy(() => import("./pages/Ubicacion.jsx"));
const Contacto        = lazy(() => import("./pages/Contacto.jsx"));
const PsicoanalistaOlivos = lazy(() => import("./pages/PsicoanalistaOlivos.jsx"));
const PsicoanalisisOnlineLanding = lazy(() => import("./pages/PsicoanalisisOnlineLanding.jsx"));
const SobrepensamientoOverthinking = lazy(() => import("./pages/SobrepensamientoOverthinking.jsx"));
const NoPuedoApagarLaCabeza = lazy(() => import("./pages/NoPuedoApagarLaCabeza.jsx"));
const SobreMi         = lazy(() => import("./pages/SobreMi.jsx"));
const ProfessionalStory = lazy(() => import("./pages/ProfessionalStory.jsx"));
const ClinicalTexts = lazy(() => import("./pages/ClinicalTexts.jsx"));
const ClinicalTextArticle = lazy(() => import("./pages/ClinicalTextArticle.jsx"));
const Privacidad      = lazy(() => import("./pages/legal/Privacidad.jsx"));
const Terminos        = lazy(() => import("./pages/legal/Terminos.jsx"));
const Consentimiento  = lazy(() => import("./pages/legal/Consentimiento.jsx"));
const AvisoInternacional = lazy(() => import("./pages/AvisoInternacional.jsx"));
const Gracias         = lazy(() => import("./pages/Gracias.jsx"));
const NotFound        = lazy(() => import("./pages/NotFound.jsx"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="w-6 h-6 rounded-full border-2 border-gold border-t-transparent animate-spin" />
    </div>
  );
}

// Run only after the selected lazy page is on screen, so legacy /#agenda
// links can find the target even on a cold start.
function RoutePosition() {
  const { pathname, hash, key } = useLocation();
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  useEffect(() => { trackPage(pathname); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col text-sumi relative">
      <BackgroundInk />
      <ScrollProgress />
      <Header />
      <SiteSEO />

      <main className="flex-1 relative z-10">
        <Suspense fallback={<PageLoader />}>
          <RoutePosition />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/testimonios" element={<Testimonios />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/ubicacion" element={<Ubicacion />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/sobrepensamiento-overthinking" element={<SobrepensamientoOverthinking />} />
            <Route path="/no-puedo-apagar-la-cabeza" element={<NoPuedoApagarLaCabeza />} />
            <Route path="/psicologo-olivos" element={<PsicoanalistaOlivos />} />
            <Route path="/psicoanalista-olivos" element={<Navigate to="/psicologo-olivos/" replace />} />
            <Route path="/psicoanalisis-online" element={<PsicoanalisisOnlineLanding />} />
            <Route path="/sobre-mi" element={<SobreMi />} />
            <Route
              path="/sobrepensamiento-experiencia-personal"
              element={<ProfessionalStory slug="sobrepensamiento-experiencia-personal" />}
            />
            <Route
              path="/rechazo-psicoanalisis-descubrimiento-lacan"
              element={<ProfessionalStory slug="rechazo-psicoanalisis-descubrimiento-lacan" />}
            />
            <Route
              path="/viaje-monte-minobu-budismo-japon"
              element={<ProfessionalStory slug="viaje-monte-minobu-budismo-japon" />}
            />
            <Route
              path="/juan-jose-tapia-fortunato-maestro-psiquiatria"
              element={<ProfessionalStory slug="juan-jose-tapia-fortunato-maestro-psiquiatria" />}
            />

            <Route path="/blog" element={<ClinicalTexts />} />
            <Route path="/blog/:slug" element={<ClinicalTextArticle />} />

            <Route path="/legal/politica-de-privacidad" element={<Privacidad />} />
            <Route path="/legal/terminos-y-condiciones" element={<Terminos />} />
            <Route path="/legal/consentimiento-informado" element={<Consentimiento />} />

            <Route path="/aviso-internacional" element={<AvisoInternacional />} />
            <Route path="/gracias" element={<Gracias />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <WhatsAppFab />
    </div>
  );
}
