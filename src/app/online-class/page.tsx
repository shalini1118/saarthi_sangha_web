import YogaMeditationPage from "./OnlineClass";

// 2. Export the static metadata object
export const metadata = {
  // Title
  title: "Online Mental Health Classes & Therapy Workshops | Saarthi Sangha",
  
  // Meta Description
  description: "Learn emotional regulation, mindfulness, and resilience through expert-led virtual sessions.",

  // Canonical Tag (use alternates.canonical)
  alternates: {
    canonical: 'https://www.saarthisangha.com/online-class',
  },

  // OPTIONAL: Add Open Graph tags for social sharing
  openGraph: {
    title: "Online Mental Health Classes & Therapy Workshops | Saarthi Sangha",
    description: "Learn emotional regulation, mindfulness, and resilience through expert-led virtual sessions.",
    url: 'https://www.saarthisangha.com/online-class',
    // ... add image, type, etc.
  },
};

// 3. Export the Server Component function
export default function YogaMeditationPageWrapper() {
  // Simply render your original client component
  return <YogaMeditationPage />;
}