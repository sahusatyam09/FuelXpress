import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { formatToIST } from '../utils/dateUtils';

const serviceLinks = [
    { label: 'On-Demand Fuel',  to: '/services/on-demand-fuel'  },
    { label: 'Corporate Fleet', to: '/services/corporate-fleet' },
    { label: 'EV Charging',     to: '/services/ev-charging'     },
    { label: 'Bulk Orders',     to: '/services/bulk-orders'     },
];

const companyLinks = [
    { label: 'About Us', to: '/about-us' },
    { label: 'Careers',  to: '/careers'  },
    { label: 'Blog',     to: '/blog'     },
    { label: 'Contact',  to: '/contact'  },
];

const legalLinks = [
    { label: 'Privacy Policy',   to: '/privacy-policy'   },
    { label: 'Terms of Service', to: '/terms-of-service' },
    { label: 'Cookie Policy',    to: '/cookie-policy'    },
];

const Footer = () => {
    return (
        <footer className="relative z-10 py-16 px-6 bg-slate-50 dark:bg-slate-950/80 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12 border-b border-slate-200 dark:border-slate-800 pb-12">

                {/* Brand — spans 2 columns */}
                <div className="lg:col-span-2 space-y-5">
                    <Link to="/" className="flex items-center space-x-2 group w-fit">
                        <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-md shadow-orange-500/20">
                            <Zap className="text-white w-5 h-5" fill="currentColor" />
                        </div>
                        <span className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">FuelXpress</span>
                    </Link>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-xs">
                        Redefining how the world refuels. Fast, safe, on-demand fuel delivery at your fingertips — anytime, anywhere.
                    </p>
                    <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">Service Active in 11+ Cities</span>
                    </div>

                    {/* App Store Buttons — external links */}
                    <div className="space-y-3 pt-2">
                        <a
                            href="https://apps.apple.com/app/fuelxpress"
                            target="_blank"
                            rel="noopener noreferrer"
                            id="footer-appstore"
                            className="w-full max-w-[200px] bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700 dark:border-slate-700/50 text-white rounded-xl p-3 flex items-center space-x-3 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] inline-flex"
                        >
                            <span className="text-2xl">🍏</span>
                            <div className="text-left">
                                <p className="text-[10px] text-slate-400 leading-none">Download on the</p>
                                <p className="font-bold leading-tight text-sm">App Store</p>
                            </div>
                        </a>
                        <a
                            href="https://play.google.com/store/apps/details?id=com.fuelxpress"
                            target="_blank"
                            rel="noopener noreferrer"
                            id="footer-playstore"
                            className="w-full max-w-[200px] bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700 dark:border-slate-700/50 text-white rounded-xl p-3 flex items-center space-x-3 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] inline-flex"
                        >
                            <span className="text-2xl">▶️</span>
                            <div className="text-left">
                                <p className="text-[10px] text-slate-400 leading-none">GET IT ON</p>
                                <p className="font-bold leading-tight text-sm">Google Play</p>
                            </div>
                        </a>
                    </div>
                </div>

                {/* Services */}
                <div className="space-y-4">
                    <h4 className="text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wider">Services</h4>
                    <ul className="space-y-3">
                        {serviceLinks.map(link => (
                            <li key={link.to}>
                                <Link
                                    to={link.to}
                                    className="text-slate-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 text-sm transition-colors duration-200"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Company */}
                <div className="space-y-4">
                    <h4 className="text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wider">Company</h4>
                    <ul className="space-y-3">
                        {companyLinks.map(link => (
                            <li key={link.to}>
                                <Link
                                    to={link.to}
                                    className="text-slate-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 text-sm transition-colors duration-200"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                    <h4 className="text-slate-900 dark:text-white font-bold text-sm uppercase tracking-wider">Support</h4>
                    <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
                        <li className="flex items-start space-x-2">
                            <span>📧</span>
                            <a href="mailto:support@fuelxpress.in" className="hover:text-orange-500 transition-colors">support@fuelxpress.in</a>
                        </li>
                        <li className="flex items-start space-x-2">
                            <span>📞</span>
                            <a href="tel:+911800123456" className="hover:text-orange-500 transition-colors">1800-123-4567 (Toll Free)</a>
                        </li>
                        <li className="flex items-start space-x-2">
                            <span>🕐</span>
                            <span>24/7 Operations</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-slate-400 dark:text-slate-500 text-sm gap-4">
                <p>© {formatToIST(new Date(), { year: 'numeric' })} FuelXpress Technologies Pvt. Ltd. All rights reserved.</p>
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                    {legalLinks.map(link => (
                        <a
                            key={link.to}
                            href={link.to}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
