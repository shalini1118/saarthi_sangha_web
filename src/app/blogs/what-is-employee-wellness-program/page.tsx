// This file is a Server Component by default (no "use client")
import EmployeeWellnessProgram from './Blog';

// 1. Define and export the Metadata object
export const metadata = {
  // Title: Sets the <title> tag
  title: "Boost Productivity with Employee Wellness Programs ",
  
  // Description: Sets the <meta name="description" ...> tag
  description: "Discover what an employee wellness program is, why it matters, and how it boosts productivity, retention, and workplace culture. Learn more with Saarthi Sangha’s expert guide.",

  // Canonical Tag: Set via the 'alternates' property
  alternates: {
    canonical: 'https://saarthisangha.com/blogs/what-is-employee-wellness-program',
  },

  // Open Graph (OG) Tags for social sharing
  openGraph: {
    title: 'Boost Productivity with Employee Wellness Programs ', // Often slightly shorter/different than the main title
    description: "Discover what an employee wellness program is, why it matters, and how it boosts productivity, retention, and workplace culture. Learn more with Saarthi Sangha’s expert guide.",
    url: 'https://saarthisangha.com/blogs/what-is-employee-wellness-program',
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
export default function PageWrapper() {
  // Renders the Client Component, which handles interactivity
  return <EmployeeWellnessProgram />;
}