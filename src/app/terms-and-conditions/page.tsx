import TermsAndConditionsPage from "./TermsConditions";


// 2. Export the static metadata object
export const metadata = {
  // Title
  title: "Terms & Conditions",
  
  // Meta Description
  description: "Saarthi Sangha Online Counseling Platform",

  // Canonical Tag (use alternates.canonical)
  alternates: {
    canonical: 'https://www.saarthisangha.com/terms-and-conditions',
  },

  // OPTIONAL: Add Open Graph tags for social sharing
  openGraph: {
    title: "Terms & Conditions",
    description: "Saarthi Sangha Online Counseling Platform",
    url: 'https://www.saarthisangha.com/terms-and-conditions',
    // ... add image, type, etc.
  },
};

// 3. Export the Server Component function
export default function PrivacyPolicyPageWrapper () {
  // Simply render your original client component
  return <TermsAndConditionsPage/>;
}