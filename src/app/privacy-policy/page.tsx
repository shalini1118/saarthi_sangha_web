import PrivacyPolicyPage from "./PrivacyPolicy";


// 2. Export the static metadata object
export const metadata = {
  // Title
  title: "Privacy Policy| Saarthi Sangha",
  
  // Meta Description
  description: "Saarthi Sangha Online Therapy Platform",

  // Canonical Tag (use alternates.canonical)
  alternates: {
    canonical: 'https://www.saarthisangha.com/privacy-policy',
  },

  // OPTIONAL: Add Open Graph tags for social sharing
  openGraph: {
    title: "Privacy Policy| Saarthi Sangha",
    description: "Saarthi Sangha Online Therapy Platform",
    url: 'https://www.saarthisangha.com/privacy-policy',
    // ... add image, type, etc.
  },
};

// 3. Export the Server Component function
export default function PrivacyPolicyPageWrapper () {
  // Simply render your original client component
  return <PrivacyPolicyPage/>;
}