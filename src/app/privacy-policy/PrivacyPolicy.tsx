// src/app/privacy-policy/page.tsx
import { TableOfContents } from "@/components/legal/TableOfcontents"; // Assuming this component exists

// Define the sections specifically for the Privacy Policy page
const privacySections = [
  { id: 'privacy-1', title: '1. Introduction' },
  { id: 'privacy-2', title: '2. Information We Collect' },
  { id: 'privacy-3', title: '3. Purpose of Data Collection' },
  { id: 'privacy-4', title: '4. Consent & User Rights' },
  { id: 'privacy-5', title: '5. Data Sharing & Security' },
  { id: 'privacy-6', title: '6. Data Retention & Deletion' },
  { id: 'privacy-7', title: '7. Cookies & Tracking' },
  { id: 'privacy-8', title: '8. Third-Party Links' },
  { id: 'privacy-9', title: '9. Updates to Policy' },
];

export default function PrivacyPolicyPage() {
    return (
        <div className="container mx-auto max-w-6xl py-16">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Left Column: Table of Contents */}
                <aside className="hidden lg:block lg:col-span-1">
                    <TableOfContents sections={privacySections} />
                </aside>

                {/* Right Column: Main Content */}
                <main className="lg:col-span-3">
                    <article className="prose prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary hover:prose-a:text-primary/80 prose-li:marker:text-primary">
                        
                        <section id="privacy-policy">
                            <h1 className="text-4xl font-semibold">Privacy Policy</h1>
                            <p className="lead !text-lg !text-muted-foreground">Last updated: {new Date('2025-06-30').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            
                            <h3 id="privacy-1" className="font-semibold">1. Introduction</h3>
                            <p>Saarthi Sangha, an initiative of Tecraki Technology Solutions Pvt Ltd, is committed to protecting your privacy and ensuring the security of your personal data. This Privacy Policy outlines how we collect, use, store, and protect your information in compliance with Indian data protection laws, including:</p>
                            <ul>
                                <li>Information Technology Act, 2000</li>
                                <li>Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</li>
                                <li>Digital Personal Data Protection Act, 2023</li>
                            </ul>
                            <p>By using our platform, you consent to the collection, processing, and storage of your personal data as described in this policy.</p>

                            <h3 id="privacy-2" className="font-semibold">2. Information We Collect</h3>
                            <h4>2.1 Personal Identification Information</h4>
                            <ul><li>Full Name</li><li>Email Address</li><li>Phone Number</li><li>Residential Address</li></ul>
                            <h4>2.2 Sensitive Personal Data</h4>
                            <ul><li>Health-related information (if applicable for therapy sessions)</li><li>Mental wellness details</li><li>Therapy preferences</li></ul>
                            <h4>2.3 Financial Information</h4>
                            <ul><li>Payment details for therapy sessions</li><li>Transaction history</li></ul>
                            <h4>2.4 Usage Data</h4>
                            <ul><li>Website interactions</li><li>Preferences and analytics</li><li>IP address and device information</li></ul>

                            <h3 id="privacy-3" className="font-semibold">3. Purpose of Data Collection</h3>
                            <p>We collect and process personal data for the following purposes:</p>
                            <ul><li>To provide mentorship, counseling, and AI-driven mental health support</li><li>To facilitate secure bookings for therapy sessions</li><li>To improve user experience and platform functionality</li><li>To comply with legal and regulatory requirements</li></ul>

                            <h3 id="privacy-4" className="font-semibold">4. Consent & User Rights</h3>
                            <p>By using Saarthi Sangha, you consent to the collection and processing of your data. You have the right to:</p>
                            <ul><li>Access, update, or delete personal data</li><li>Withdraw consent for data processing</li><li>Request information on how data is used</li></ul>
                            <p>Users can exercise these rights by contacting us at <a href="mailto:contact@saarthisangha.com">contact@saarthisangha.com</a>.</p>

                            <h3 id="privacy-5" className="font-semibold">5. Data Sharing & Security</h3>
                            <p>We do not sell or share personal data with third parties except:</p>
                            <ul><li>When required by law enforcement or regulatory authorities</li><li>With licensed counselors and psychologists for therapy sessions</li><li>For secure payment processing</li></ul>
                            <p>We implement reasonable security practices to protect your data, including encryption, access controls, and secure storage.</p>

                            <h3 id="privacy-6" className="font-semibold">6. Data Retention & Deletion</h3>
                            <p>Personal data is retained only as long as necessary for the intended purpose. Users may request data deletion at any time by contacting <a href="mailto:contact@saarthisangha.com">contact@saarthisangha.com</a>.</p>

                            <h3 id="privacy-7" className="font-semibold">7. Cookies & Tracking Technologies</h3>
                            <p>We use cookies and tracking technologies to enhance user experience. Users may opt out of cookies through browser settings.</p>

                            <h3 id="privacy-8" className="font-semibold">8. Third-Party Links</h3>
                            <p>Our website may contain links to third-party websites. Saarthi Sangha is not responsible for the privacy practices of external sites.</p>

                            <h3 id="privacy-9" className="font-semibold">9. Updates to Privacy Policy</h3>
                            <p>We may update this Privacy Policy periodically. Users will be notified of significant changes via email or website notifications.</p>
                            <p>📩 For privacy-related inquiries, contact us at: <a className="text-blue-600 hover:text-blue-700" href="mailto:contact@saarthisangha.com">contact@saarthisangha.com</a></p>
                        </section>
                    </article>
                </main>
            </div>
        </div>
    );
}