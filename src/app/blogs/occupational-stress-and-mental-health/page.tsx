// This file is a Server Component by default (no "use client")
import OccupationalStressBlogPage from './Blog';

// 1. Define and export the Metadata object
export const metadata = {
  // Title: Sets the <title> tag
  title: "Why Therapy Is a Safe Space: Online Counseling in Delhi NCR",
  
  // Description: Sets the <meta name="description" ...> tag
  description: "Connect with trusted mental wellness mentors for emotional guidance and resilience coaching.",

  // Canonical Tag: Set via the 'alternates' property
  alternates: {
    canonical: 'https://www.saarthisangha.com/blogs/therapy-safe-space-delhi-ncr',
  },

  // Open Graph (OG) Tags for social sharing
  openGraph: {
    title: 'Why Therapy Is a Safe Space: Online Counseling in Delhi NCR', // Often slightly shorter/different than the main title
    description: "Connect with trusted mental wellness mentors for emotional guidance and resilience coaching.",
    url: 'https://www.saarthisangha.com/blogs/therapy-safe-space-delhi-ncr',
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
  return <OccupationalStressBlogPage />;
}