import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal, { RevealGroup } from '../components/Reveal';
import PageTransition from '../components/PageTransition';
import AnimatedBackground from '../components/AnimatedBackground';
const Login = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { login, loginWithGoogle } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const handleSignIn = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const result = await login(email, password);
        setLoading(false);
        if (result.success) {
            navigate('/');
        } else {
            setError(result.message || 'Login failed. Please try again.');
        }
    };

    const handleGoogleSignIn = async () => {
        setLoading(true);
        const result = await loginWithGoogle();
        setLoading(false);
        if (result.success) {
            navigate('/');
        } else {
            setError(result.message || 'Google Sign-In failed.');
        }
    };

    return (
        <PageTransition>
            <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
                <AnimatedBackground />

                <Reveal direction="right" className="absolute top-8 left-8 z-20">
                    <Link to="/" className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all group">
                        <div className="p-2 bg-white dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-full group-hover:scale-110 group-hover:border-orange-500/50 transition-all fx-btn">
                            <ArrowLeft size={18} />
                        </div>
                        <span className="font-semibold text-sm tracking-wide">Back to Home</span>
                    </Link>
                </Reveal>

                <div className="w-full max-w-[1000px] grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    {/* Left Side: Illustration / Info */}
                    <div className="hidden lg:block space-y-8 pr-12">
                        <Reveal direction="down" delay={0.1}>
                            <div className="inline-flex items-center space-x-3 group">
                                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-all shadow-lg shadow-orange-500/40">
                                    <Zap className="text-white w-6 h-6 -rotate-12 group-hover:rotate-0 transition-all" fill="currentColor" />
                                </div>
                                <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">
                                    Fuel<span className="text-orange-500">Xpress</span>
                                </span>
                            </div>
                        </Reveal>
                        <Reveal direction="left" delay={0.2}>
                            <h1 className="text-5xl font-black text-slate-900 dark:text-white leading-tight">
                                Fuel Delivery <br />
                                <span className="text-orange-500">Reimagined.</span>
                            </h1>
                            <p className="text-lg text-slate-500 dark:text-slate-400 mt-4 max-w-sm">
                                Join thousands of smart drivers who never visit a fuel station. Fast, secure, and right to your door.
                            </p>
                        </Reveal>
                        <Reveal direction="up" delay={0.3} scale={true}>
                            <div className="relative group">
                                <div className="absolute inset-0 bg-orange-500/20 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                <img 
                                    src="/assets/hero_illustration_1775465660828.png" 
                                    alt="Fuel Delivery" 
                                    className="relative w-full h-[320px] object-cover rounded-[2.5rem] shadow-2xl transform transition-transform group-hover:scale-[1.02]"
                                />
                            </div>
                        </Reveal>
                    </div>

                    {/* Right Side: Login Form */}
                    <Reveal direction="up" delay={0.4} scale={true}>
                        <div className="glass-card p-8 md:p-12 border-white/5 relative overflow-hidden group fx-card">
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-orange-500/5 rounded-full blur-3xl group-hover:bg-orange-500/10 transition-colors"></div>

                            <div className="mb-10 lg:hidden text-center">
                                <div className="inline-flex items-center space-x-3 group mb-4">
                                    <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-all shadow-lg shadow-orange-500/40">
                                        <Zap className="text-white w-6 h-6 -rotate-12 group-hover:rotate-0 transition-all" fill="currentColor" />
                                    </div>
                                    <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">
                                        Fuel<span className="text-orange-500">Xpress</span>
                                    </span>
                                </div>
                            </div>

                            <div className="mb-10 text-center lg:text-left">
                                <h2 className="text-4xl font-black text-slate-900 dark:text-white transition-colors">Sign In</h2>
                                <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Welcome back to the future of fueling.</p>
                            </div>

                            {error && (
                                <motion.div 
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-500 text-sm font-bold text-center"
                                >
                                    {error}
                                </motion.div>
                            )}

                            <div className="space-y-6 relative z-10">
                                <RevealGroup stagger={0.1} direction="up">
                                    <button 
                                        onClick={handleGoogleSignIn}
                                        disabled={loading}
                                        className="w-full flex items-center justify-center space-x-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 py-4 rounded-2xl font-bold text-slate-700 dark:text-white transition-all fx-btn disabled:opacity-50"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24">
                                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                        </svg>
                                        <span>Sign in with Google</span>
                                    </button>

                                    <div className="flex items-center space-x-4">
                                        <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">or use email</span>
                                        <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
                                    </div>

                                    <form onSubmit={handleSignIn} className="space-y-6">
                                        <div>
                                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 ml-1">Email Address</label>
                                            <input 
                                                type="email" 
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-5 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-orange-500/50 transition-colors"
                                                placeholder="name@example.com"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 ml-1">Password</label>
                                            <input 
                                                type="password" 
                                                required
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-5 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-orange-500/50 transition-colors"
                                                placeholder="••••••••"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-orange-500/20 transition-all fx-btn fx-glow-hover disabled:opacity-50"
                                        >
                                            {loading ? 'Entering...' : 'Sign In Now'}
                                        </button>
                                    </form>
                                </RevealGroup>
                            </div>
                            
                            <Reveal direction="up" delay={0.8} className="mt-8 text-center border-t border-slate-100 dark:border-slate-800/50 pt-8">
                                <p className="text-slate-500 text-sm font-medium">
                                    Don't have an account? <Link to="/register" className="text-orange-500 hover:text-orange-400 font-black ml-1">Create one</Link>
                                </p>
                            </Reveal>
                        </div>
                    </Reveal>
                </div>
            </div>
        </PageTransition>
    );
};

export default Login;
