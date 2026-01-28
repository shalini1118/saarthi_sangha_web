import { TableOfContents } from "@/components/legal/TableOfcontents"; 

// Define the sections specifically for the new Terms & Conditions page
const termsSections = [
  { id: 'terms-1', title: '1. Acceptance of Terms' },
  { id: 'terms-2', title: '2. Services Offered' },
  { id: 'terms-3', title: '3. User Eligibility & Responsibilities' },
  { id: 'terms-4', title: '4. Payments, Subscriptions & Refunds' },
  { id: 'terms-5', title: '5. Medical Disclaimer' },
  { id: 'terms-6', title: '6. Platform Content & IP' },
  { id: 'terms-7', title: '7. Community Conduct & Restrictions' },
  { id: 'terms-8', title: '8. Mobile App Usage' },
  { id: 'terms-9', title: '9. Data Privacy & Security' },
  { id: 'terms-10', title: '10. Limitation of Liability' },
  { id: 'terms-11', title: '11. Dispute Resolution & Jurisdiction' },
  { id: 'terms-12', title: '12. Termination of Use' },
  { id: 'terms-13', title: '13. Modifications to the Policy' },
];

export default function TermsAndConditionsPage() {
    return (
        <div className="container mx-auto max-w-6xl py-16">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Left Column: Table of Contents */}
                <aside className="hidden lg:block lg:col-span-1">
                    <TableOfContents sections={termsSections} />
                </aside>

                {/* Right Column: Main Content */}
                <main className="lg:col-span-3">
                    <article className="prose prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary hover:prose-a:text-primary/80 prose-li:marker:text-primary">

                        <section id="terms-and-conditions">
                            <h1 className="text-4xl font-semibold">Terms & Conditions</h1>
                            <p className="lead !text-lg !text-muted-foreground">
                                Effective From: {new Date('2025-06-30').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}, 
                                Entity: Saarthi Sangha, an initiative of Tecraki Technology Solutions Pvt. Ltd.
                            </p>

                            <h3 className="font-semibold"id="terms-1">1. Acceptance of Terms</h3>
                            <p>By accessing or using Saarthi Sangha (&quot;Platform&quot;), you agree to be legally bound by these Terms & Conditions (“Agreement”). This Agreement governs your use of all services provided by Tecraki Technology Solutions Pvt. Ltd. (“Company,” “We,” “Us,” “Our”).</p>
                            <p>By signing up, creating an account, or engaging with any services, you confirm your acceptance of:</p>
                            <ul>
                                <li>These Terms & Conditions</li>
                                <li>Our <a className="text-blue-600 hover:text-blue-700" href="/privacy-policy">Privacy Policy</a></li>
                                <li>Our Cookie Policy, if applicable</li>
                            </ul>
                            <p>If you are accepting on behalf of a company, you warrant that you have authority to bind the organization. If you are under the legal age of majority, a parent or legal guardian must accept these Terms on your behalf.</p>

                            <h3 className="font-semibold"id="terms-2">2. Services Offered</h3>
                            <p>Saarthi Sangha provides wellness, mentorship, and emotional health services including:</p>
                            <ul>
                                <li>Mentorship  Circles</li>
                                <li>Professional Counseling & Therapy Sessions</li>
                                <li>Community Engagement & Awareness Initiatives</li>
                                <li>In-app Journaling, Self-Assessments, and Reflection Tools</li>
                            </ul>

                            <h3 className="font-semibold"id="terms-3">3. User Eligibility & Responsibilities</h3>
                            <p>You agree to:</p>
                            <ul>
                                <li>Provide accurate and truthful registration information</li>
                                <li>Maintain the confidentiality of your login credentials</li>
                                <li>Use the platform for lawful and respectful purposes</li>
                                <li>Refrain from infringing any third-party rights</li>
                                <li>Comply with age and medical consent requirements (e.g. parental consent for minors, doctor approval for at-risk individuals)</li>
                            </ul>
                            <p>We may require identity verification where necessary.</p>

                            <h3 className="font-semibold"id="terms-4">4. Payments, Subscriptions & Refunds</h3>
                            <ul>
                                <li>Services may be accessed through one-time purchases or recurring subscription plans</li>
                                <li>All payments are processed through secure gateways</li>
                                <li>Refunds:
                                    <ul>
                                        <li>Therapy session cancellations eligible for refund if made 24 hours in advance</li>
                                        <li>No partial refunds on monthly subscriptions</li>
                                    </ul>
                                </li>
                                <li>We reserve the right to revise pricing or billing cycles with prior notice</li>
                            </ul>

                            <h3 className="font-semibold"id="terms-5">5. Medical Disclaimer</h3>
                            <p>Saarthi Sangha does not offer medical diagnoses or emergency care. Our services are not a substitute for medical consultation. You must consult a healthcare professional before using any mental health services, especially if pregnant, on medication, or diagnosed with psychiatric or physical conditions.</p>

                            <h3 className="font-semibold"id="terms-6">6. Platform Content & Intellectual Property</h3>
                            <p>All original content on Saarthi Sangha—AI prompts, illustrations, session modules, branding, audio, video, text, and frameworks—are owned or licensed by Tecraki Technology Solutions Pvt. Ltd.</p>
                            <p>You may not copy, modify, distribute, or reverse engineer any part of the platform without written consent.</p>

                            <h3 className="font-semibold"id="terms-7">7. Community Conduct & Platform Restrictions</h3>
                            <p>By using our platform, you agree not to:</p>
                            <ul>
                                <li>Harass, threaten, or misuse support professionals or fellow users</li>
                                <li>Upload false, obscene, infringing, or misleading content</li>
                                <li>Share login credentials or access services via unauthorized means</li>
                                <li>Circumvent payment or usage limits</li>
                                <li>Engage in automated scraping, hacking, or attempts to damage the Platform</li>
                                <li>Use Saarthi Sangha while under the influence of drugs, alcohol, or unstable medical conditions</li>
                            </ul>
                            <p>We reserve the right to suspend or terminate accounts at our discretion in the case of violations.</p>

                            <h3 className="font-semibold"id="terms-8">8. Mobile App Usage</h3>
                            <ul>
                                <li>We grant a personal, non-transferable license to access the mobile app</li>
                                <li>You may not copy, modify, or sell the app, or disable its protective features</li>
                                <li>By installing the app, you accept that standard data charges may apply</li>
                            </ul>

                            <h3 className="font-semibold"id="terms-9">9. Data Privacy & Security</h3>
                            <p>We collect and process user data in accordance with applicable Indian laws. Key statutes include:</p>
                            <ul>
                                <li>Information Technology Act, 2000</li>
                                <li>IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</li>
                                <li>Digital Personal Data Protection Act, 2023</li>
                            </ul>
                            <p>We implement reasonable physical, technical, and administrative safeguards. Users may request data access, correction, or deletion via our Privacy Policy.</p>

                            <h3 className="font-semibold"id="terms-10">10. Limitation of Liability</h3>
                            <p>Saarthi Sangha is not liable for:</p>
                            <ul>
                                <li>Mental health outcomes of peer or professional sessions</li>
                                <li>Third-party payment gateway failures</li>
                                <li>Inaccuracies in user-submitted data</li>
                                <li>Service disruption due to Force Majeure (natural disasters, internet outages, etc.)</li>
                            </ul>
                            <p>To the maximum extent allowed by law, our total liability shall not exceed the amount paid by the user for services during the last 12 months.</p>

                            <h3 className="font-semibold"id="terms-11">11. Dispute Resolution & Legal Jurisdiction</h3>
                            <ul>
                                <li>We encourage resolution through good faith discussions</li>
                                <li>If unresolved, disputes will be settled via binding arbitration under the Arbitration and Conciliation Act, 1996</li>
                                <li>Legal jurisdiction: Courts of Delhi, India</li>
                            </ul>

                            <h3 className="font-semibold"id="terms-12">12. Termination of Use</h3>
                            <p>We reserve the right to suspend or terminate access without notice if:</p>
                            <ul>
                                <li>Terms are violated</li>
                                <li>Abuse or harassment is reported</li>
                                <li>Illegal use or behavior endangers the platform community</li>
                            </ul>
                            <p>Users may delete accounts at any time; however, no refunds will be provided unless specified under Clause 4.</p>

                            <h3 className="font-semibold"id="terms-13">13. Modifications to the Policy</h3>
                            <p>These Terms may be updated periodically. Users will be notified of material changes. Continued use of the platform constitutes acceptance of the updated Terms.</p>
                        </section>
                    </article>
                </main>
            </div>
        </div>
    );
}