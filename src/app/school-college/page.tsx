import SchoolWellnessPage from "./SchoolCollage";



// 2. Export the static metadata object
export const metadata = {
  // Title
  title: "Youth Mental Wellness Programs Online in Delhi NCR | Saarthi Sangha",
  
  // Meta Description
  description: "Saarthi Sangha offers emotional wellness programs for schools and colleges. Build resilience in young minds.",

  // Canonical Tag (use alternates.canonical)
  alternates: {
    canonical: 'https://www.saarthisangha.com/school-collage',
  },

  // OPTIONAL: Add Open Graph tags for social sharing
  openGraph: {
    title: "Youth Mental Wellness Programs Online in Delhi NCR | Saarthi Sangha",
    description: "Saarthi Sangha offers emotional wellness programs for schools and colleges. Build resilience in young minds.",
    url: 'https://www.saarthisangha.com/school-collage',
    // ... add image, type, etc.
  },
};

// 3. Export the Server Component function
export default function PrivacyPolicyPageWrapper () {
  // Simply render your original client component
  return <SchoolWellnessPage/>;
}