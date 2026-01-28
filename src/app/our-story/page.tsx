import OurStoryPage from "./OurStory";

// 2. Export the static metadata object
export const metadata = {
  // Title
  title: "Our Story | Saarthi Sangha",
  
  // Meta Description
  description: "Mental Wellness Experts in Delhi NCR",

  // Canonical Tag (use alternates.canonical)
  alternates: {
    canonical: 'https://www.saarthisangha.com/our-story',
  },

  // OPTIONAL: Add Open Graph tags for social sharing
  openGraph: {
    title: "Our Story | Saarthi Sangha",
    description: "Mental Wellness Experts in Delhi NCR",
    url: 'https://www.saarthisangha.com/our-story',
    // ... add image, type, etc.
  },
};

// 3. Export the Server Component function
export default function OurStoryPageWrapper () {
  // Simply render your original client component
  return <OurStoryPage />;
}