import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Resources from './pages/Resources.jsx';
import ResourceDetails from './pages/ResourceDetails.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ResourceForm from './pages/ResourceForm.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:id" element={<ResourceDetails />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/resources/new" element={<ProtectedRoute><ResourceForm /></ProtectedRoute>} />
          <Route path="/admin/resources/:id/edit" element={<ProtectedRoute><ResourceForm /></ProtectedRoute>} />
          <Route path="*" element={
            <div className="wrap page"><h1>Page not found</h1><p><Link to="/">Go back home</Link></p></div>
          } />
        </Routes>
      </main>
      <footer className="footer">
        <div className="wrap">
          In immediate danger? Call <a href="tel:112">112</a>. For women-specific help call <a href="tel:181">181</a>.
        </div>
      </footer>
    </>
  );
}
