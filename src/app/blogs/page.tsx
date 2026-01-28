
import BlogPage from "./BlogPage";
// 2. Export the static metadata object
export const metadata = {
  // Title
  title: "Mental Health & Therapy Blog | Online Counseling & Wellness Insights | Saarthi Sangha",
  
  // Meta Description
  description: "Saarthi Sangha Online Therapy Platform",

  // Canonical Tag (use alternates.canonical)
  alternates: {
    canonical: 'https://www.saarthisangha.com/blogs',
  },

  // OPTIONAL: Add Open Graph tags for social sharing
  openGraph: {
    title: "Mental Health & Therapy Blog | Online Counseling & Wellness Insights | Saarthi Sangha",
    description: "Saarthi Sangha Online Therapy Platform",
    url: 'https://www.saarthisangha.com/blogs',
    // ... add image, type, etc.
  },
};

// 3. Export the Server Component function
export default function PageWrapper () {
  // Simply render your original client component
  return <BlogPage/>;
}