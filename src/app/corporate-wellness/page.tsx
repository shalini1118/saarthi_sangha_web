// This file is a Server Component by default (no "use client")
import CorporateWellnessPage from "./Corporate-wellness";

// 1. Define and export the Metadata object
export const metadata = {
  // Title: Sets the <title> tag
  title: "Corporate Wellness Program In Delhi NCR India | Employee Mental Health Solutions | Saarthi Sangha",
  
  // Description: Sets the <meta name="description" ...> tag
  description: "Saarthi Sangha offers corporate wellness & employee mental health programs in Delhi NCR. EAP by Saarthi Sangha. Improve workplace productivity with expert counseling, stress management workshops, and therapy sessions.",

  // Canonical Tag: Set via the 'alternates' property
  alternates: {
    canonical: 'https://saarthisangha.com/corporate-wellness/',
  },

  // Open Graph (OG) Tags for social sharing
  openGraph: {
    title: 'Corporate Wellness Program In Delhi NCR India | Employee Mental Health Solutions | Saarthi Sangha', // Often slightly shorter/different than the main title
    description: "Saarthi Sangha offers corporate wellness & employee mental health programs in Delhi NCR. EAP by Saarthi Sangha. Improve workplace productivity with expert counseling, stress management workshops, and therapy sessions.",
    siteName: "Saarthi Sangha",
    url: 'https://saarthisangha.com/corporate-wellness/',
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
  return <CorporateWellnessPage />;
}