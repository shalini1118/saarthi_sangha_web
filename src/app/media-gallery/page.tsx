 
import MediaGallery from "./MediaGallery";

// 2. Export the static metadata object
export const metadata = {
  // Title
  title: "Mental Wellness Events & Impact Stories | Saarthi Sangha",
  
  // Meta Description
  description: "Explore Saarthi Sangha’s community work, therapy sessions, and wellness initiatives in action.",

  // Canonical Tag (use alternates.canonical)
  alternates: {
    canonical: 'https://www.saarthisangha.com/media-gallery',
  },

  // OPTIONAL: Add Open Graph tags for social sharing
  openGraph: {
    title: "Mental Wellness Events & Impact Stories | Saarthi Sangha",
    description: "Explore Saarthi Sangha’s community work, therapy sessions, and wellness initiatives in action.",
    url: 'https://www.saarthisangha.com/media-gallery',
    // ... add image, type, etc.
  },
};

// 3. Export the Server Component function
export default function FindMentorPageWrapper() {
  // Simply render your original client component
  return <MediaGallery />;
}