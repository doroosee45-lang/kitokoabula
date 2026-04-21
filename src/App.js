import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ProjectProvider }     from './components/contexts/ProjectContext';
import { RealisationProvider } from './components/contexts/RealisationContext';
import { BureauProvider }      from './components/contexts/BureauContext';
import { SecteurProvider }     from './components/contexts/SecteurContext';
import { PlanProvider }        from './components/contexts/PlanContext';
import { TeamProvider }        from './components/contexts/Teamcontext';

// Pages principales
import Accueil        from './pages/global/Accueil';
import Services       from './pages/global/Services';
import Projets        from './pages/global/Projets';
import Digitalisation from './pages/global/Digitalisation';
import Bureau         from './pages/bureau/Bureau';
import Contact        from './pages/contact&team/Contact';
import Devis          from './pages/contact&team/Devis';
import Login          from './pages/auth/Login';
import Register       from './pages/auth/Register';
import Dashboard      from './pages/Dashboard';
import Realisation    from './pages/global/Realisation';
import About          from './pages/global/About';
import Plan           from './pages/global/Plan';
import Team           from './pages/contact&team/Team';
import AddTeam        from './pages/contact&team/AddTeam';
import AdminDashboard from './pages/AdminDashboard';

// Pages Add
import AddProjet         from './pages/global/AddProjet';
import AddRealisation    from './pages/global/AddRealisation';
import AddMembre         from './pages/bureau/AddMembre';
import AddSecteurProject from './pages/global/AddSecteurProject';
import AddPlan           from './pages/global/AddPlan';

// Pages secteurs
import { Architecture } from './pages/servicesBom/Architecture';
import { Btp }          from './pages/servicesBom/Btp';
import { Transport }    from './pages/servicesBom/Transport';
import { Elevage }      from './pages/servicesBom/Elevage';
import { Pisciculture } from './pages/servicesBom/Pisciculture';
import { Digital }      from './pages/servicesBom/Digital';

function App() {
  const location = useLocation();

  const hideNavbarPaths = ['/dashboard', '/admindashboard'];
  const shouldHideNavbar = hideNavbarPaths.includes(location.pathname);

  return (
    <ProjectProvider>
      <RealisationProvider>
        <BureauProvider>
          <SecteurProvider>
            <PlanProvider>
              <TeamProvider>
                <div className="app">
                  {!shouldHideNavbar && <Navbar />}

                  {/* ✅ AnimatePresence supprimé — causait removeChild avec le traducteur Edge */}
                  <Routes>
                    {/* Pages principales */}
                    <Route path="/"               element={<Accueil />} />
                    <Route path="/services"       element={<Services />} />
                    <Route path="/projets"        element={<Projets />} />
                    <Route path="/projets/add"    element={<AddProjet />} />
                    <Route path="/digitalisation" element={<Digitalisation />} />
                    <Route path="/bureau"         element={<Bureau />} />
                    <Route path="/addMembre"      element={<AddMembre />} />
                    <Route path="/contact"        element={<Contact />} />
                    <Route path="/devis"          element={<Devis />} />
                    <Route path="/login"          element={<Login />} />
                    <Route path="/dashboard"      element={<Dashboard />} />
                    <Route path="/realisations"   element={<Realisation />} />
                    <Route path="/addRealisation" element={<AddRealisation />} />
                    <Route path="/about"          element={<About />} />
                    <Route path="/plan"           element={<Plan />} />
                    <Route path="/plan/add"       element={<AddPlan />} />
                    <Route path="/register"       element={<Register />} />
                    <Route path="/team"           element={<Team />} />
                    <Route path="/addTeam"        element={<AddTeam />} />
                    <Route path="/adminDashboard" element={<AdminDashboard />} />

                    {/* Pages secteurs */}
                    <Route path="/architecture" element={<Architecture />} />
                    <Route path="/btp"          element={<Btp />} />
                    <Route path="/transport"    element={<Transport />} />
                    <Route path="/elevage"      element={<Elevage />} />
                    <Route path="/pisciculture" element={<Pisciculture />} />
                    <Route path="/digital"      element={<Digital />} />

                    {/* Route dynamique secteur */}
                    <Route path="/addSecteurProject/:secteur" element={<AddSecteurProject />} />
                  </Routes>

                  <Footer />
                </div>
              </TeamProvider>
            </PlanProvider>
          </SecteurProvider>
        </BureauProvider>
      </RealisationProvider>
    </ProjectProvider>
  );
}

export default App;