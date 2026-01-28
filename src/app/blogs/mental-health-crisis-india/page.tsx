// This file is a Server Component by default (no "use client")
import MentalHealthWakeUpCall from './Blog';

// 1. Define and export the Metadata object
export const metadata = {
  // Title: Sets the <title> tag
  title: "Mental Health Crisis in India: Why Online Therapy Matters Today",
  
  // Description: Sets the <meta name="description" ...> tag
  description: "Connect with trusted mental wellness mentors for emotional guidance and resilience coaching.",

  // Canonical Tag: Set via the 'alternates' property
  alternates: {
    canonical: 'https://www.saarthisangha.com/blogs/mental-health-crisis-india',
  },

  // Open Graph (OG) Tags for social sharing
  openGraph: {
    title: 'Mental Health Crisis in India: Why Online Therapy Matters Today', // Often slightly shorter/different than the main title
    description: "Connect with trusted mental wellness mentors for emotional guidance and resilience coaching.",
    url: 'https://www.saarthisangha.com/blogs/mental-health-crisis-india',
    type: 'website',
    // ... other OG properties (like images)
  },
  
  // Twitter Card Tags
  twitter: {
    card: 'summary_large_image',
    // ... other Twitter properties
  }
};

// 2. Export the wrapper component
export default function FindMentorPageWrapper() {
  // Renders the Client Component, which handles interactivity
  return <MentalHealthWakeUpCall />;
}