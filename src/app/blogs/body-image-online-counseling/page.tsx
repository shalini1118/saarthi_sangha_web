// This file is a Server Component by default (no "use client")
import BeyondTheScalePage from './Blog';

// 1. Define and export the Metadata object
export const metadata = {
  // Title: Sets the <title> tag
  title: "Beyond the Scale: Healing Body Image Issues with Online Counseling",
  
  // Description: Sets the <meta name="description" ...> tag
  description: "Connect with trusted mental wellness mentors for emotional guidance and resilience coaching.",

  // Canonical Tag: Set via the 'alternates' property
  alternates: {
    canonical: 'https://www.saarthisangha.com/blogs/body-image-online-counseling',
  },

  // Open Graph (OG) Tags for social sharing
  openGraph: {
    title: 'Beyond the Scale: Healing Body Image Issues with Online Counseling', // Often slightly shorter/different than the main title
    description: "Connect with trusted mental wellness mentors for emotional guidance and resilience coaching.",
    url: 'https://www.saarthisangha.com/blogs/body-image-online-counseling',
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
  return <BeyondTheScalePage/>;
}