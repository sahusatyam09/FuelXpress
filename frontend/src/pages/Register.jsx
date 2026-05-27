import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Zap, ArrowLeft, ShieldCheck, Mail, Phone, Car, MapPin, User, Lock, ArrowRight, Loader2 } from 'lucide-react';
import Reveal, { RevealGroup } from '../components/Reveal';
import PageTransition from '../components/PageTransition';
import AnimatedBackground from '../components/AnimatedBackground';

const Register = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { login, loginWithGoogle } = useAuth();
    const [step, setStep] = useState('register'); // 'register' or 'otp'
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        vehicle: '',
        location: '',
        password: ''
    });
    const [otp, setOtp] = useState('');
    const [generatedOtp, setGeneratedOtp] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const redirectTo = searchParams.get('redirectTo');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = (e) => {
        e.preventDefault();
        setError('');

        const { name, email, phone, vehicle, location, password } = formData;
        if (!name || !email || !phone || !vehicle || !location || !password) {
            setError('Please fill in all details');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.com$/;
        if (!emailRegex.test(email)) {
            setError("Email must be valid and end with '.com'");
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            setError("Phone number must be exactly 10 digits");
            return;
        }

        const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
        setGeneratedOtp(newOtp);
        alert(`🔐 SECURE OTP SENT!\n\nEmail: ${email}\nSMS: ${phone}\n\n[SIMULATION] Your code is: ${newOtp}`);
        setStep('otp');
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError('');

        if (otp === generatedOtp) {
            setLoading(true);
            try {
                const response = await fetch('http://localhost:3000/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                
                const data = await response.json();

                if (response.ok) {
                    // Try to auto-login the user immediately!
                    const authResult = await login(formData.email, formData.password);
                    if (authResult.success) {
                        alert('✅ Registration successful! Safely logged in.');
                        navigate('/dashboard');
                    } else {
                        navigate('/login');
                    }
                } else {
                    setError(`❌ Database Error: ${data.error || 'Registration failed'}`);
                }
            } catch (err) {
                setError('❌ Server Connection Error');
            } finally {
                setLoading(false);
            }
        } else {
            setError('❌ Incorrect OTP entered! Verification failed.');
        }
    };

    return (
        <PageTransition>
            <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
                <AnimatedBackground />

                <Reveal direction="right" className="absolute top-8 left-8 z-20">
                    <Link to="/" className="flex items-center space-x-2 text-slate-400 hover:text-white transition-all group">
                        <div className="p-2 bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-full group-hover:scale-110 group-hover:border-orange-500/50 transition-all fx-btn">
                            <ArrowLeft size={18} />
                        </div>
                        <span className="font-semibold text-sm tracking-wide">Back to Home</span>
                    </Link>
                </Reveal>

                <div className="w-full max-w-lg relative z-10 py-12">
                    <div className="text-center mb-8">
                        <Reveal direction="down" delay={0.2}>
                            <div className="inline-flex items-center space-x-3 mb-6 group">
                                <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-all shadow-lg shadow-orange-500/40">
                                    <Zap className="text-white w-7 h-7 -rotate-12 group-hover:rotate-0 transition-all" fill="currentColor" />
                                </div>
                                <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter transition-colors">
                                    Fuel<span className="text-orange-500">Xpress</span>
                                </span>
                            </div>
                        </Reveal>
                        <Reveal direction="up" delay={0.3}>
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white transition-colors">
                                {step === 'register' ? 'Join the Fleet' : 'Identity Verification'}
                            </h2>
                            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
                                {step === 'register' ? 'Experience the future of refueling' : 'Entering secure verification protocol'}
                            </p>
                        </Reveal>
                    </div>

                    <Reveal direction="up" delay={0.4} scale={true}>
                        <div className="glass-card p-8 md:p-10 shadow-3xl border-white/5 relative overflow-hidden group fx-card">
                            <div className="absolute -top-24 -left-24 w-48 h-48 bg-orange-500/5 rounded-full blur-3xl group-hover:bg-orange-500/10 transition-colors"></div>

                            {error && (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold rounded-2xl text-center"
                                >
                                    {error}
                                </motion.div>
                            )}

                            <AnimatePresence mode="wait">
                                {step === 'register' ? (
                                    <motion.form 
                                        key="register-form"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        onSubmit={handleRegister} 
                                        className="space-y-4"
                                    >
                                        <RevealGroup stagger={0.05} direction="up">
                                            <button 
                                                type="button"
                                                onClick={async () => {
                                                    setLoading(true);
                                                    const res = await loginWithGoogle();
                                                    setLoading(false);
                                                    if (res.success) {
                                                        navigate('/dashboard');
                                                    } else {
                                                        setError(res.message);
                                                    }
                                                }}
                                                disabled={loading}
                                                className="w-full flex items-center justify-center space-x-3 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 py-4 rounded-2xl font-bold text-slate-700 dark:text-white transition-all fx-btn disabled:opacity-50 mb-6"
                                            >
                                                <svg width="20" height="20" viewBox="0 0 24 24">
                                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                                </svg>
                                                <span>Continue with Google</span>
                                            </button>

                                            <div className="flex items-center space-x-4 mb-6">
                                                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">or manual entry</span>
                                                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                                            </div>

                                            <div className="space-y-2 mb-4">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                                                <div className="relative group">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 group-focus-within:text-orange-500 w-5 h-5 transition-colors" />
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        placeholder="John Doe"
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 focus:border-orange-500/50 text-slate-900 dark:text-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 mb-4">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                                                    <div className="relative group">
                                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 group-focus-within:text-orange-500 w-5 h-5 transition-colors" />
                                                        <input
                                                            type="email"
                                                            name="email"
                                                            placeholder="john@example.com"
                                                            value={formData.email}
                                                            onChange={handleChange}
                                                            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 focus:border-orange-500/50 text-slate-900 dark:text-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Mobile Contact</label>
                                                    <div className="relative group">
                                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 group-focus-within:text-orange-500 w-5 h-5 transition-colors" />
                                                        <input
                                                            type="text"
                                                            name="phone"
                                                            placeholder="9876543210"
                                                            value={formData.phone}
                                                            onChange={handleChange}
                                                            className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 focus:border-orange-500/50 text-slate-900 dark:text-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-2 mb-4">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Vehicle Registration Number</label>
                                                <div className="relative group">
                                                    <Car className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 group-focus-within:text-orange-500 w-5 h-5 transition-colors" />
                                                    <input
                                                        type="text"
                                                        name="vehicle"
                                                        placeholder="MH12AB1234"
                                                        value={formData.vehicle}
                                                        onChange={handleChange}
                                                        className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 focus:border-orange-500/50 text-slate-900 dark:text-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2 mb-4">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Primary Delivery Address</label>
                                                <div className="relative group">
                                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 group-focus-within:text-orange-500 w-5 h-5 transition-colors" />
                                                    <input
                                                        type="text"
                                                        name="location"
                                                        placeholder="Avenue Road, Sector 5"
                                                        value={formData.location}
                                                        onChange={handleChange}
                                                        className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 focus:border-orange-500/50 text-slate-900 dark:text-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2 mb-6">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">New Secure Password</label>
                                                <div className="relative group">
                                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 group-focus-within:text-orange-500 w-5 h-5 transition-colors" />
                                                    <input
                                                        type="password"
                                                        name="password"
                                                        placeholder="••••••••"
                                                        value={formData.password}
                                                        onChange={handleChange}
                                                        className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 focus:border-orange-500/50 text-slate-900 dark:text-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all"
                                                    />
                                                </div>
                                            </div>

                                            <button
                                                type="submit"
                                                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-orange-500/20 transition-all flex items-center justify-center space-x-3 fx-btn fx-glow-hover"
                                            >
                                                <span>Initiate Verification</span>
                                                <ArrowRight size={22} />
                                            </button>
                                        </RevealGroup>
                                    </motion.form>
                                ) : (
                                    <motion.form 
                                        key="otp-form"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        onSubmit={handleVerifyOtp} 
                                        className="space-y-8"
                                    >
                                        <div className="flex justify-center flex-col items-center space-y-6">
                                            <motion.div 
                                                animate={{ 
                                                    scale: [1, 1.1, 1],
                                                    rotate: [0, 5, -5, 0]
                                                }}
                                                transition={{ repeat: Infinity, duration: 2 }}
                                                className="p-5 bg-orange-500/10 rounded-3xl"
                                            >
                                                <ShieldCheck className="w-14 h-14 text-orange-500" />
                                            </motion.div>
                                            <div className="flex justify-center mb-8">
                                                <input
                                                    type="text"
                                                    value={otp}
                                                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                                    placeholder="0000"
                                                    className="w-56 bg-white dark:bg-slate-950 border-2 border-dashed border-slate-200 dark:border-slate-800 focus:border-orange-500 text-slate-900 dark:text-white text-5xl font-black tracking-[0.6em] text-center rounded-3xl py-6 outline-none transition-all fx-glow-hover"
                                                    maxLength={4}
                                                />
                                            </div>
                                            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Enter the 4-digit security code</p>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className={`w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-orange-500/20 transition-all flex items-center justify-center space-x-3 fx-btn fx-glow-hover ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                                                <>
                                                    <span>Authorize Membership</span>
                                                    <ArrowRight size={22} />
                                                </>
                                            )}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setStep('register')}
                                            className="w-full text-slate-500 hover:text-orange-500 font-black transition-all text-[10px] uppercase tracking-[0.2em] fx-btn"
                                        >
                                            Cancel & Return to Data Entry
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>

                            <div className="mt-8 text-center pt-8 border-t border-slate-800/50">
                                <p className="text-slate-500 text-sm font-medium">
                                    Already part of the fleet?{' '}
                                    <Link to={`/login${redirectTo ? `?redirectTo=${redirectTo}` : ''}`} className="text-orange-500 font-black hover:text-orange-400 ml-1">
                                        Secure Login
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </PageTransition>
    );
};

export default Register;
