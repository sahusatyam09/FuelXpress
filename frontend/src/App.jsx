import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import ScrollToTop from './components/ScrollToTop';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider }  from './context/AuthContext';
import { FuelPriceProvider } from './context/FuelPriceContext';

import Layout from './components/Layout';

// --- Optimized Loading Fallback ---
const PageLoader = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-transparent relative z-[100]">
        <div className="w-12 h-12 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin mb-4" />
        <span className="text-slate-500 font-black text-xs uppercase tracking-widest animate-pulse">Fueling Up...</span>
    </div>
);

// --- Lazy Routes (Non-Blocking) ---

// Core
const LandingPage    = lazy(() => import('./LandingPage'));
const Register       = lazy(() => import('./pages/Register'));
const Login          = lazy(() => import('./pages/Login'));
const Dashboard      = lazy(() => import('./pages/Dashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AdminRoute     = lazy(() => import('./components/AdminRoute'));
const HowItWorks     = lazy(() => import('./pages/HowItWorks'));
const Features       = lazy(() => import('./pages/Features'));
const LiveTracking   = lazy(() => import('./pages/LiveTracking'));

// Services
const OnDemandFuel   = lazy(() => import('./pages/services/OnDemandFuel'));
const CorporateFleet = lazy(() => import('./pages/services/CorporateFleet'));
const EvCharging     = lazy(() => import('./pages/services/EvCharging'));
const BulkOrders     = lazy(() => import('./pages/services/BulkOrders'));
const FleetManager    = lazy(() => import('./pages/services/FleetManager'));
const OrderNow       = lazy(() => import('./pages/OrderNow')); 
const Payment        = lazy(() => import('./pages/Payment'));

// Solutions
const BuddyCan      = lazy(() => import('./pages/solutions/BuddyCan'));
const Vault         = lazy(() => import('./pages/solutions/Vault'));
const DieselDelivery = lazy(() => import('./pages/solutions/DieselDelivery'));

// Company
const AboutUs        = lazy(() => import('./pages/AboutUs'));
const Careers        = lazy(() => import('./pages/Careers'));
const Blog           = lazy(() => import('./pages/Blog'));
const Contact        = lazy(() => import('./pages/Contact'));

// Legal
const PrivacyPolicy  = lazy(() => import('./pages/legal/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/legal/TermsOfService'));
const CookiePolicy   = lazy(() => import('./pages/legal/CookiePolicy'));

// AnimatePresence needs access to location, so inner component reads it
function AnimatedRoutes() {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait" initial={false}>
            <Suspense fallback={<PageLoader />}>
                <Routes location={location} key={location.pathname}>

                    {/* ── Routes inside shared Layout (Navbar + AnimatedBG + Footer) ── */}
                    <Route path="/"                    element={<Layout><LandingPage /></Layout>} />
                    <Route path="/how-it-works"        element={<Layout><HowItWorks /></Layout>} />
                    <Route path="/features"            element={<Layout><Features /></Layout>} />
                    <Route path="/live-tracking"       element={<Layout><LiveTracking /></Layout>} />
                    <Route path="/order.html"          element={<Layout><OrderNow /></Layout>} />

                    {/* Services */}
                    <Route path="/services/on-demand-fuel"   element={<Layout><OnDemandFuel /></Layout>} />
                    <Route path="/services/corporate-fleet"  element={<Layout><CorporateFleet /></Layout>} />
                    <Route path="/services/ev-charging"      element={<Layout><EvCharging /></Layout>} />
                    <Route path="/services/bulk-orders"      element={<Layout><BulkOrders /></Layout>} />
                    <Route path="/services/fleet-ai"         element={<Layout><FleetManager /></Layout>} />

                    {/* Company */}
                    <Route path="/about-us"  element={<Layout><AboutUs /></Layout>} />
                    <Route path="/careers"   element={<Layout><Careers /></Layout>} />
                    <Route path="/blog"      element={<Layout><Blog /></Layout>} />
                    <Route path="/contact"   element={<Layout><Contact /></Layout>} />

                    {/* Legal */}
                    <Route path="/privacy-policy"    element={<Layout><PrivacyPolicy /></Layout>} />
                    <Route path="/terms-of-service"  element={<Layout><TermsOfService /></Layout>} />
                    <Route path="/cookie-policy"     element={<Layout><CookiePolicy /></Layout>} />

                    {/* Solutions */}
                    <Route path="/solutions/buddy-can"       element={<Layout><BuddyCan /></Layout>} />
                    <Route path="/solutions/fb-vault"        element={<Layout><Vault /></Layout>} />
                    <Route path="/solutions/diesel-delivery" element={<Layout><DieselDelivery /></Layout>} />

                    {/* ── Full-screen layouts (no shared footer) ── */}
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/admin"     element={<AdminRoute><AdminDashboard /></AdminRoute>} />
                    <Route path="/register"  element={<Register />} />
                    <Route path="/login"     element={<Login />} />
                    
                    {/* Payment */}
                    <Route path="/payment"       element={<Payment />} />
                    <Route path="/payment.html"  element={<Payment />} />
                </Routes>
            </Suspense>
        </AnimatePresence>
    );
}

function App() {
    return (
        <AuthProvider>
            <ThemeProvider>
                <BrowserRouter>
                    <ScrollToTop />
                    <FuelPriceProvider>
                        <AnimatedRoutes />
                    </FuelPriceProvider>
                </BrowserRouter>
            </ThemeProvider>
        </AuthProvider>
    );
}

export default App;
