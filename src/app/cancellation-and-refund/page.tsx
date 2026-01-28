// src/app/refund-policy/page.tsx
import { TableOfContents } from "@/components/legal/TableOfcontents"; // Ensure this path is correct

// Define the sections specifically for the Refund & Cancellation Policy page
const refundSections = [
  { id: 'refund-1', title: '1. Booking Cancellations' },
  { id: 'refund-2', title: '2. Subscription Plans' },
  { id: 'refund-3', title: '3. Processing of Refunds' },
  { id: 'refund-4', title: '4. Cancellation by Saarthi Sangha' },
  { id: 'refund-5', title: '5. How to Request a Cancellation' },
];

export default function RefundPolicyPage() {
    return (
        <div className="container mx-auto max-w-6xl py-16">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Left Column: Table of Contents */}
                <aside className="hidden lg:block lg:col-span-1">
                    <TableOfContents sections={refundSections} />
                </aside>

                {/* Right Column: Main Content */}
                <main className="lg:col-span-3">
                    <article className="prose prose-invert max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-primary hover:prose-a:text-primary/80 prose-li:marker:text-primary">

                        <section id="refund-and-cancellation-policy">
                            <h1 className="text-4xl font-semibold">Refund & Cancellation Policy</h1>
                            <p className="lead !text-lg !text-muted-foreground">
                                Effective From: {new Date('2025-06-30').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}. 
                                <br/>
                                Applies To: All services offered by Saarthi Sangha, an initiative of Tecraki Technology Solutions Pvt. Ltd.
                            </p>

                            <h3 className="font-semibold"id="refund-1">1. Booking Cancellations</h3>
                            <h4>1.1 Therapy & Counseling Sessions</h4>
                            <ul>
                                <li>Users may reschedule a session only once, and must do so at least 3 hours before the scheduled session time.</li>
                                <li>Cancellations made at least 24 hours in advance are eligible for a full refund.</li>
                                <li>Cancellations made within 24 hours of the scheduled session (and after the rescheduling window) are non-refundable.</li>
                            </ul>
                            <h4>1.2 Mentorship Circles & Group Programs</h4>
                            <ul>
                                <li>Group session bookings are non-refundable.</li>
                                <li>However, users may request to transfer attendance to a future group session of equal value, subject to availability and approval.</li>
                            </ul>

                            <h3 className="font-semibold"id="refund-2">2. Subscription Plans</h3>
                            <h4>2.1 Monthly/Annual Plans</h4>
                            <ul>
                                <li>Subscriptions can be canceled at any time.</li>
                                <li>Canceling stops future billing, but no partial refunds are issued for remaining time in the billing cycle.</li>
                            </ul>
                            <h4>2.2 Trial Periods</h4>
                            <ul>
                                <li>Free trials carry no charges.</li>
                                <li>If you move to a paid plan post-trial, cancel before the billing start date to avoid charges.</li>
                            </ul>

                            <h3 className="font-semibold"id="refund-3">3. Processing of Refunds</h3>
                            <ul>
                                <li>Approved refunds are credited within 7–10 business days to the original payment method.</li>
                                <li>Saarthi Sangha is not responsible for delays by banks or third-party payment gateways.</li>
                            </ul>

                            <h3 className="font-semibold"id="refund-4">4. Cancellation by Saarthi Sangha</h3>
                            <ul>
                                <li>We may cancel or reschedule sessions due to expert unavailability, system errors, or unforeseen circumstances.</li>
                                <li>In such cases, users will be offered a full refund or the opportunity to reschedule without penalty.</li>
                            </ul>

                            <h3 className="font-semibold"id="refund-5">5. How to Request a Cancellation or Refund</h3>
                            <ul>
                                <li>Users can cancel bookings or subscriptions directly through the Saarthi Sangha platform.</li>
                                <li>For additional support or refund requests, users may also email <a className="text-blue-600 hover:text-blue-700" href="mailto:contact@saarthisangha.com">contact@saarthisangha.com</a> with:
                                    <ul>
                                        <li>Full name and registered contact details</li>
                                        <li>Booking or transaction ID</li>
                                        <li>Reason for cancellation or refund</li>
                                    </ul>
                                </li>
                            </ul>
                        </section>
                    </article>
                </main>
            </div>
        </div>
    );
}