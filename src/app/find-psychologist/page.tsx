import FindPsychologistPage from "./FindPsychologist";

// 2. Export the static metadata object
export const metadata = {
  // Title
  title: "Online Psychological Counseling in Delhi NCR | India's Best Psychologists | Saarthi Sangha",
  
  // Meta Description
  description: "Book expert therapy sessions with certified psychologists online. Confidential, personalized support from Saarthi Sangha",

  // Canonical Tag (use alternates.canonical)
  alternates: {
    canonical: 'https://www.saarthisangha.com/find-psychologist/',
  },

  // OPTIONAL: Add Open Graph tags for social sharing
  openGraph: {
    title: "Online Psychological Counseling in Delhi NCR | India's Best Psychologists | Saarthi Sangha",
    description: "Book expert therapy sessions with certified psychologists online. Confidential, personalized support from Saarthi Sangha",
    url: 'https://www.saarthisangha.com/find-psychologist/',
    // ... add image, type, etc.
  },
};

// 3. Export the Server Component function
export default function FindMentorPageWrapper() {
  // Simply render your original client component
  return <FindPsychologistPage/>
}