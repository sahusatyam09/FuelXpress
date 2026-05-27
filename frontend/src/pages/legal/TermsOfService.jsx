import React from 'react';
import PageTransition from '../../components/PageTransition';

export default function TermsOfService() {
    return (
        <PageTransition>
            <section className="pt-20 pb-8 px-6">
                <div className="max-w-3xl mx-auto space-y-4">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest">Legal</div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">Terms of Service</h1>
                    <p className="text-sm text-slate-400">Last updated: April 1, 2025</p>
                    <div className="h-px bg-slate-200 dark:bg-slate-800" />
                </div>
            </section>
            <section className="py-8 px-6 pb-24">
                <div className="max-w-3xl mx-auto legal-prose text-slate-700 dark:text-slate-300">

                    <p>Please read these Terms of Service ("Terms") carefully before using the FuelXpress mobile application and website (the "Platform") operated by FuelXpress Technologies Private Limited. By accessing or using the Platform, you agree to be bound by these Terms.</p>

                    <h2>1. Eligibility</h2>
                    <p>You must be at least 18 years of age and legally capable of entering into binding contracts to use the Platform. By using the Platform, you represent and warrant that you meet these requirements.</p>

                    <h2>2. Account Registration</h2>
                    <ul>
                        <li>You must provide accurate, complete registration information including a valid mobile number and email.</li>
                        <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
                        <li>You agree to notify us immediately of any unauthorized use of your account.</li>
                        <li>FuelXpress reserves the right to suspend or terminate accounts that violate these Terms.</li>
                    </ul>

                    <h2>3. Fuel Delivery Service</h2>
                    <ul>
                        <li>Deliveries are available only within FuelXpress's active service areas. Availability may vary by city.</li>
                        <li>The 30-minute delivery guarantee applies within core service zones. Delays caused by traffic, weather, or force majeure are excluded.</li>
                        <li>Minimum order quantity is 5 litres. Maximum quantities depend on tanker capacity at the time of dispatch.</li>
                        <li>You must be present at the delivery location at the time of arrival to receive and approve the delivery.</li>
                        <li>FuelXpress drivers are not responsible for issues arising from incorrect vehicle fuel type selected by the customer.</li>
                    </ul>

                    <h2>4. Payments & Pricing</h2>
                    <ul>
                        <li>Fuel prices are dynamic and may change in real-time based on market rates from OMC price revisions.</li>
                        <li>The price displayed at order confirmation is the price you pay, regardless of subsequent market changes.</li>
                        <li>All payments are processed via Razorpay and are subject to their terms and policies.</li>
                        <li>Delivery fees are non-refundable except under our 30-minute guarantee or a confirmed service failure.</li>
                        <li>Invoices are generated automatically and are GST-compliant for deliveries within India.</li>
                    </ul>

                    <h2>5. Cancellation & Refunds</h2>
                    <ul>
                        <li>Orders may be cancelled within 3 minutes of placement for a full refund.</li>
                        <li>Cancellations after dispatch will incur a cancellation fee of ₹50.</li>
                        <li>Refunds are processed within 5-7 business days to the original payment method.</li>
                    </ul>

                    <h2>6. Prohibited Uses</h2>
                    <p>You agree not to use the Platform to:</p>
                    <ul>
                        <li>Order fuel for resale or commercial hoarding purposes without a business account.</li>
                        <li>Provide false location information to circumvent delivery zone restrictions.</li>
                        <li>Abuse our refund or guarantee policies through fraudulent claims.</li>
                        <li>Interfere with or disrupt the Platform's infrastructure or security.</li>
                    </ul>

                    <h2>7. Limitation of Liability</h2>
                    <p>To the maximum extent permitted by applicable law, FuelXpress shall not be liable for any indirect, incidental, special, or consequential damages arising from use of the Platform. Our maximum aggregate liability for any claim shall not exceed the amount paid by you for the specific order giving rise to the claim.</p>

                    <h2>8. Governing Law</h2>
                    <p>These Terms shall be governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of Pune, Maharashtra.</p>

                    <h2>9. Changes to Terms</h2>
                    <p>We may update these Terms from time to time. We will notify you of significant changes via email or in-app notification. Your continued use of the Platform after such notification constitutes acceptance of the updated Terms.</p>

                    <h2>10. Contact</h2>
                    <p>Questions about these Terms? Contact us at <a href="mailto:legal@fuelxpress.in" className="text-orange-500 hover:underline">legal@fuelxpress.in</a>.</p>
                </div>
            </section>
        </PageTransition>
    );
}
