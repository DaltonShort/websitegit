import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthProvider from './components/AuthProvider';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import { useAuth } from './hooks/authContext';
import './App.css';

const Projects = lazy(() => import('./pages/Projects'));
const Miscellaneous = lazy(() => import('./pages/Miscellaneous'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const ProjectsAdmin = lazy(() => import('./pages/ProjectsAdmin'));
const NotFound = lazy(() => import('./pages/NotFound'));

function AdminRoute() {
  const { isAdmin, ready } = useAuth();
  if (!ready) return <p className="container section muted">Loading…</p>;
  return isAdmin ? <ProjectsAdmin /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <Router basename="/websitegit">
        <ScrollToTop />
        <Navbar />
        <main>
          <Suspense fallback={<p className="container section muted">Loading…</p>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/miscellaneous" element={<Miscellaneous />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin-projects" element={<AdminRoute />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </Router>
    </AuthProvider>
  );
}
