// src/app/service-delivery-policy/page.tsx
import { TableOfContents } from "@/components/legal/TableOfcontents"; // Ensure this path is correct

// Define the sections specifically for this page's Table of Contents
const deliverySections = [
  { id: 'delivery-1', title: '1. Scope of Digital Services' },
  { id: 'delivery-2', title: '2. Session Access & Scheduling' },
  { id: 'delivery-3', title: '3. Delivery Timeframe' },
  { id: 'delivery-4', title: '4. Service Non-Delivery Scenarios' },
  { id: 'delivery-5', title: '5. Support & Access Issues' },
];

export default function ServiceDeliveryPolicyPage() {
    return (
        <div className="container mx-auto max-w-6xl py-16">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Left Column: Table of Contents */}
                <aside className="hidden lg:block lg:col-span-1">
                    <TableOfContents sections={deliverySections} />
                </aside>

                {/* Right Column: Main Content */}
                <main className="lg:col-span-3">
                    <article className="prose prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary hover:prose-a:text-primary/80 prose-li:marker:text-primary">

                        <section id="service-delivery-policy">
                            <h1 className="text-4xl font-semibold">Service Delivery Policy</h1>
                            <p className="lead !text-lg !text-muted-foreground">
                                Effective From: {new Date('2025-06-30').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}. 
                                <br/>
                                Applies To: All digital services provided by Saarthi Sangha, an initiative of Tecraki Technology Solutions Pvt. Ltd.
                            </p>

                            <h3 className="font-semibold" id="delivery-1">1. Scope of Digital Services</h3>
                            <p>Saarthi Sangha delivers digital mental wellness services, including but not limited to:</p>
                            <ul>
                                <li>Online psychologist and therapy sessions</li>
                                <li>Mentorship  circles</li>
                                <li>Access to digital assessments, journals, and guided content</li>
                            </ul>
                            <p>No physical products are shipped or delivered as part of these offerings.</p>

                            <h3 className="font-semibold" id="delivery-2">2. Session Access & Scheduling</h3>
                            <ul>
                                <li>Upon successful payment and booking, users receive instant confirmation and access to session details via email.</li>
                                <li>All sessions are conducted through secure video platforms integrated within or linked to the Saarthi Sangha app or website.</li>
                            </ul>

                            <h3 className="font-semibold" id="delivery-3">3. Delivery Timeframe</h3>
                            <ul>
                                <li>Sessions are delivered on the selected date and time as per the user&apos;s booking.</li>
                            </ul>

                            <h3 className="font-semibold" id="delivery-4">4. Service Non-Delivery Scenarios</h3>
                            <p>If a session cannot be delivered due to:</p>
                            <ul>
                                <li>Technical issues on our side</li>
                                <li>No-show by a scheduled therapist or mentor</li>
                            </ul>
                            <p>Users will be offered the option to reschedule or receive a full refund per our <a href="/refund-policy">Refund & Cancellation Policy</a>.</p>

                            <h3 className="font-semibold" id="delivery-5">5. Support & Access Issues</h3>
                            <p>In case of login issues, session link problems, or digital access delays, users should contact our support team at <a href="mailto:contact@saarthisangha.com" className="text-blue-600 hover:text-blue-700" >contact@saarthisangha.com</a>. Most concerns are resolved within 24–48 hours.</p>

                        </section>
                    </article>
                </main>
            </div>
        </div>
    );
}