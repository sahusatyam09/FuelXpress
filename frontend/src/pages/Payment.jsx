import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

export default function Payment() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    
    // Extract dynamic url parameters
    const fuel = searchParams.get('fuel') || 'Premium Petrol';
    const rawQty = searchParams.get('qty') || '40';
    const rawTotal = searchParams.get('total') || '4480';
    const rawDelivery = searchParams.get('delivery') || '0';
    const rawFuelCost = searchParams.get('fuelCost') || '0';
    
    const scheduledDate = searchParams.get('date');
    const scheduledTime = searchParams.get('time');
    
    const qty = `${rawQty}L`;
    // Format prices nicely
    const formatPrice = (p) => isNaN(Number(p)) ? p : Number(p).toLocaleString('en-IN');
    const total = formatPrice(rawTotal);
    const delivery = formatPrice(rawDelivery);
    const fuelCost = formatPrice(rawFuelCost);

    const formatDateShort = (dateStr) => {
        if (!dateStr) return null;
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    const [isConnecting, setIsConnecting] = useState(false);
    const [connectionStage, setConnectionStage] = useState(0); // 0=hidden, 1=spinner, 2=success

    // Simulate ripple and payment click
    const handlePaymentClick = async (url) => {
        setIsConnecting(true);
        setConnectionStage(1);

        // --- NEW: PERSIST ORDER TO DATABASE ---
        try {
            const savedUser = JSON.parse(localStorage.getItem('user'));
            if (savedUser && savedUser._id) {
                const orderData = {
                    userId: savedUser._id,
                    fuelType: fuel,
                    quantity: parseFloat(rawQty),
                    totalPrice: parseFloat(rawTotal),
                    status: 'Pending',
                    location: {
                        address: searchParams.get('address') || 'Not provided',
                        coordinates: [
                            parseFloat(searchParams.get('lng')) || 0,
                            parseFloat(searchParams.get('lat')) || 0
                        ]
                    },
                    scheduledDate: scheduledDate,
                    scheduledTime: scheduledTime
                };

                await fetch('/order', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(orderData)
                });
            }
        } catch (err) {
            console.error("Order persistence failed:", err);
            // We continue anyway so user doesn't get stuck in a "failed to save" loop if DB is flaky
        }

        // Stage 2: Success styling
        setTimeout(() => {
            setConnectionStage(2);
        }, 1300);

        // Stage 3: Redirect out to the external gateway
        setTimeout(() => {
            setIsConnecting(false);
            setConnectionStage(0);

            // Open Live Tracking in a new tab after 2 seconds (as requested for demo/real-time feel)
            window.open('/live-tracking', '_blank');

            window.location.href = url; // Hard redirect to gateway
        }, 2500);
    };

    return (
        <PageTransition>
            <div 
                className="relative flex flex-col items-center justify-center p-4 sm:p-8 min-h-screen overflow-hidden"
                style={{
                    background: 'linear-gradient(-45deg, #FF8C00, #F59E0B, #FDE68A, #FFB347)',
                    backgroundSize: '400% 400%',
                    animation: 'gradientBG 15s ease infinite',
                }}
            >
                {/* Global Keyframes injected inline just for this component */}
                <style>{`
                    @keyframes gradientBG {
                        0% { background-position: 0% 50%; }
                        50% { background-position: 100% 50%; }
                        100% { background-position: 0% 50%; }
                    }
                    @keyframes floatBlob {
                        0% { transform: translateY(0px) scale(1); }
                        100% { transform: translateY(-30px) scale(1.1); }
                    }
                    .payment-blob {
                        position: absolute;
                        filter: blur(80px);
                        z-index: 0;
                        opacity: 0.6;
                        animation: floatBlob 8s infinite alternate ease-in-out;
                    }
                    .pay-card {
                        background: rgba(255, 255, 255, 0.85);
                        border: 1px solid rgba(255,255,255,0.8);
                        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                        position: relative;
                        overflow: hidden;
                    }
                    .pay-card:hover {
                        transform: translateY(-4px) scale(1.02);
                        box-shadow: 0 15px 30px rgba(245, 158, 11, 0.25);
                        background: #ffffff;
                        border-color: #F59E0B;
                    }
                    .glow-border {
                        position: absolute;
                        inset: -2px;
                        background: linear-gradient(90deg, #F59E0B, #ef4444, #F59E0B);
                        z-index: 0;
                        filter: blur(8px);
                        opacity: 0;
                        transition: opacity 0.3s;
                    }
                    .pay-card:hover .glow-border {
                        opacity: 0.7;
                    }
                    .spinner-custom {
                        border: 4px solid rgba(255, 255, 255, 0.3);
                        border-top: 4px solid #F59E0B;
                        border-radius: 50%;
                        width: 60px;
                        height: 60px;
                        animation: spin 1s linear infinite;
                    }
                    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
                `}</style>

                {/* Abstract BG Blobs */}
                <div className="payment-blob bg-orange-400 w-72 h-72 rounded-full top-10 left-10"></div>
                <div className="payment-blob bg-amber-200 w-96 h-96 rounded-full bottom-10 right-10" style={{ animationDelay: '-2s' }}></div>
                <div className="payment-blob bg-yellow-100 w-64 h-64 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_80px_rgba(255,255,255,0.8)]"></div>

                {/* Main Glass Panel */}
                <main className="glass-panel w-full max-w-3xl rounded-3xl p-6 sm:p-10 relative z-10 flex flex-col pt-12" style={{
                    background: 'rgba(255, 255, 255, 0.45)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255, 255, 255, 0.6)', boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)'
                }}>
                    
                    {/* Header & Nav */}
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/30">
                        <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 bg-white/40 hover:bg-white/60 rounded-full text-orange-600 transition-all shadow-md group">
                            <svg className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        </button>
                        <div className="text-right">
                            <p className="text-xs font-extrabold tracking-widest text-orange-800 uppercase">Step 2 of 3</p>
                            <div className="flex items-center space-x-1 mt-1 justify-end">
                                <div className="w-8 h-1.5 bg-orange-500/30 rounded-full"></div>
                                <div className="w-8 h-1.5 bg-orange-500 rounded-full shadow-[0_0_8px_#f97316]"></div>
                                <div className="w-8 h-1.5 bg-white/50 rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl shadow-lg mb-4 text-white">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight drop-shadow-sm">Secure Payment Portal</h1>
                        <p className="text-gray-800 font-medium mt-2 opacity-90">Choose your preferred safe payment method below.</p>
                    </div>

                    {/* Detailed Order Summary Card */}
                    <div className="bg-white/40 rounded-3xl p-6 mb-8 shadow-sm border border-white space-y-4 transition-all hover:bg-white/60">
                        <div className="flex justify-between items-start pb-4 border-b border-gray-900/10">
                            <div className="flex items-center space-x-4">
                                <div className="bg-orange-100 p-3 rounded-full text-orange-600 text-xl shadow-inner">⛽</div>
                                <div className="text-left">
                                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Fuel Details</p>
                                    <p className="font-black text-gray-900 text-lg">{fuel} ({qty})</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Priority</p>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${scheduledDate ? 'bg-blue-500/10 text-blue-600' : 'bg-orange-500/10 text-orange-600'}`}>
                                    {scheduledDate ? 'Scheduled' : 'Emergency (ASAP)'}
                                </span>
                            </div>
                        </div>

                        {scheduledDate && (
                            <div className="bg-blue-50/50 border border-blue-100/50 rounded-2xl p-4 flex items-center justify-between mb-4 animate-in fade-in slide-in-from-top-4 duration-500">
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest leading-none mb-1">Schedule Slot</p>
                                        <p className="text-xs font-black text-blue-900">{formatDateShort(scheduledDate)} | {scheduledTime}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <svg className="w-5 h-5 text-blue-400 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                            </div>
                        )}
                        
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-600 font-bold">Fuel Cost</span>
                                <span className="text-gray-900 font-black">₹{fuelCost}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-600 font-bold">Delivery Charge</span>
                                <span className="text-gray-900 font-black">₹{delivery}</span>
                            </div>
                            <div className="pt-3 border-t border-dashed border-gray-300 flex justify-between items-center">
                                <span className="text-gray-900 font-black text-lg uppercase tracking-tight">Total Payable</span>
                                <span className="text-3xl font-black text-orange-600 animate-pulse-slow">₹{total}</span>
                            </div>
                        </div>
                    </div>

                    {/* Providers Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 flex-wrap gap-4 sm:gap-6 mb-8 w-full">
                        <button onClick={() => handlePaymentClick('https://pay.google.com')} className="pay-card p-4 rounded-2xl flex items-center shadow-sm w-full">
                            <div className="glow-border"></div>
                            <div className="absolute top-[0px] right-[0px]">
                                <span className="bg-gradient-to-r z-10 relative from-red-500 to-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-md uppercase tracking-wide">Fastest ⚡</span>
                            </div>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5a/Google_Pay_Logo.svg" className="w-12 h-12 object-contain bg-white rounded-full p-2 shadow-sm border border-gray-100 relative z-10" alt="GPay" />
                            <div className="ml-4 text-left relative z-10">
                                <p className="font-bold text-gray-900 text-lg">Google Pay</p>
                                <p className="text-xs text-green-700 font-bold flex items-center gap-1"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Instant Approval</p>
                            </div>
                        </button>

                        <button onClick={() => handlePaymentClick('https://www.phonepe.com')} className="pay-card p-4 rounded-2xl flex items-center shadow-sm w-full">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/0/0b/PhonePe_Logo.png" className="w-12 h-12 relative z-10 object-contain bg-white rounded-full p-1.5 shadow-sm border border-gray-100" alt="PhonePe" />
                            <div className="ml-4 text-left relative z-10">
                                <p className="font-bold text-gray-900 text-lg">PhonePe</p>
                                <p className="text-xs text-gray-600 font-bold">UPI AutoPay supported</p>
                            </div>
                        </button>

                        <button onClick={() => handlePaymentClick('https://paytm.com')} className="pay-card p-4 rounded-2xl flex items-center shadow-sm w-full">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/4/42/Paytm_logo.png" className="w-12 h-12 relative z-10 object-contain bg-white rounded-full p-2 shadow-sm border border-gray-100" alt="Paytm" />
                            <div className="ml-4 text-left relative z-10">
                                <p className="font-bold text-gray-900 text-lg">Paytm</p>
                                <p className="text-xs text-gray-600 font-bold">Wallet & Direct Transfer</p>
                            </div>
                        </button>

                        <button onClick={() => handlePaymentClick('https://razorpay.com')} className="pay-card p-4 rounded-2xl flex items-center shadow-sm w-full">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/2/20/Razorpay_Logo.svg" className="w-12 h-12 relative z-10 object-contain bg-white rounded-full p-2.5 shadow-sm border border-gray-100" alt="Cards" />
                            <div className="ml-4 text-left relative z-10">
                                <p className="font-bold text-gray-900 text-lg">Debit / Credit Card</p>
                                <p className="text-xs text-gray-600 font-bold">Powered by Razorpay</p>
                            </div>
                        </button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="flex justify-center flex-wrap gap-3 sm:gap-4 text-xs font-extrabold text-gray-700 mb-8 uppercase tracking-wider">
                        <div className="flex items-center gap-1.5 bg-white/40 px-3 py-2 rounded-lg shadow-sm border border-white/40">
                            <span className="text-green-700 text-sm">🏛️</span> Bank Grade
                        </div>
                        <div className="flex items-center gap-1.5 bg-white/40 px-3 py-2 rounded-lg shadow-sm border border-white/40">
                            <span className="text-blue-700 text-sm">🛡️</span> PCI-DSS
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="border-t border-gray-900/10 pt-6">
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 text-sm text-gray-900 font-bold">
                            <span className="flex items-center gap-2"><svg className="w-5 h-5 text-green-700" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg> 100% Secure Checkout</span>
                            <span className="flex items-center gap-2 text-gray-400 hidden sm:inline">|</span>
                            <span className="flex items-center gap-2"><svg className="w-5 h-5 text-orange-700" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z" clipRule="evenodd"></path></svg> Instant Auth</span>
                        </div>
                    </div>
                </main>

                {/* FULL SCREEN SUCCESS OVERLAY */}
                <div 
                    className={`fixed inset-0 z-50 bg-white/70 backdrop-blur-xl items-center justify-center flex-col 
                    transition-opacity duration-500 ease-in-out ${isConnecting ? 'flex opacity-100' : 'hidden opacity-0'}`}
                >
                    <div 
                        className="spinner-custom mb-6 transition-colors duration-500" 
                        style={{
                            borderColor: connectionStage === 2 ? 'rgba(22, 163, 74, 0.3)' : 'rgba(255, 255, 255, 0.3)',
                            borderTopColor: connectionStage === 2 ? '#16A34A' : '#F59E0B'
                        }} 
                    />
                    <h2 className={`text-3xl font-extrabold transition-colors duration-500 ${connectionStage === 2 ? 'text-green-600' : 'text-gray-900'}`}>
                        {connectionStage === 2 ? 'Payment Gateway Ready ✨' : 'Connecting securely...'}
                    </h2>
                    <p className="text-gray-600 font-bold mt-2 tracking-wide">Please do not refresh this page.</p>
                </div>
            </div>
        </PageTransition>
    );
}
