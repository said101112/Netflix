import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from './pages/home/HomePage';
import Search from './pages/SearchPage';
import SearchHistory from './pages/SearchHistoryPage';
import Watch from './pages/WatchPage';
import Login from './pages/LoginPage';
import SignUp from './pages/SignUpPage';
import ForgotPassword from './pages/ForgotPasswordPage';
import ResetPassword from './pages/ResetPasswordPage';
import EmailVerification from './pages/EmailVerificationPage';
import NotFound from './pages/NotFoundPage';
import AdminUploadPage from './pages/AdminUploadPage';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';
import { useAuthStore } from './store/auth.store.js';

function App() {
  const { checkAuth, isCheckingAuth, user } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth) return <LoadingSpinner />;

  return (
    <>
      <Routes>
        {/* protected routes */}
        <Route 
          path="/" 
          element={!user ? <Home /> : (user.role === 'admin' ? <Navigate to="/admin/upload" /> : <Home />)} 
        />
        <Route path="/search" element={user && user.role !== 'admin' ? <Search /> : <Navigate to={user ? "/admin/upload" : "/login"} />} />
        <Route path="/history" element={user && user.role !== 'admin' ? <SearchHistory /> : <Navigate to={user ? "/admin/upload" : "/login"} />} />
        <Route path="/watch/:id" element={user && user.role !== 'admin' ? <Watch /> : <Navigate to={user ? "/admin/upload" : "/login"} />} />

        {/* public routes for the authentication or authorization page */}
        <Route path="/login" element={!user ? <Login /> : (user.role === 'admin' ? <Navigate to="/admin/upload" /> : <Navigate to="/" />)} />
        <Route path="/signup" element={!user ? <SignUp /> : (user.role === 'admin' ? <Navigate to="/admin/upload" /> : <Navigate to="/" />)} />
        <Route path="/forgot/password" element={!user ? <ForgotPassword /> : (user.role === 'admin' ? <Navigate to="/admin/upload" /> : <Navigate to="/" />)} />
        <Route path="/reset/password/:token" element={!user ? <ResetPassword /> : (user.role === 'admin' ? <Navigate to="/admin/upload" /> : <Navigate to="/" />)} />
        <Route
          path="/verify/email"
          element={user && !user?.isVerified ? <EmailVerification /> : <Navigate to={user?.role === 'admin' ? "/admin/upload" : "/"} />}
        />

        {/* Add more routes as needed */}
        {/* <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} /> */}

        {/* route for the 404 page */}
        <Route path="/admin/upload" element={user && user.role === 'admin' ? <AdminUploadPage /> : <Navigate to="/" />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Toaster />
    </>
  );
}

export default App;
