export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  imageUrl: string;
  date: string;
  readTime: string;
  category: string;
  link?: string; 
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Therapy: A Safe Space, Not a Last Resort",
    excerpt: "In today's world where everything is fast-paced and pressure-filled, the word therapy is often whispered with hesitation or avoided altogether, as if it's something reserved only for people who are \"broken\" or \"struggling too much.\"",
    slug: "Therapy: A Safe Space, Not a Last Resort",
    imageUrl: "/blogs/blog1.jpg",
    date: "15-06-2025",
    readTime: "8 min read",
    category: "Mental Health",
    link:"/blogs/therapy-safe-space-delhi-ncr"
  },
  {
    id: "2",
    title: "Beyond the Scale",
    excerpt: "In today's world, our reflections are constantly compared not just in mirrors, but through filtered selfies, online trends, and \"ideal body\" reels that flood our feeds. With so many voices telling us what we should look like, it's no wonder so many of us ask:",
    slug: "complete-guide-to-framer-motion",
    imageUrl: "/blogs/blog22.jpg",
    date: "20-06-2025",
    readTime: "8 min read",
    category: "Health & Wellness",
    link: "/blogs/body-image-online-counseling"
  },
  {
    id: "3",
    title: "The Invisible Weight of Repetition",
    excerpt: "One of the most common patterns in the lives of housewives is routine. Routine that is not the comforting kind, but a cycle that rarely offers space for self-expression, exploration, or change.",
    slug: "building-accessible-web-apps",
    imageUrl: "/blogs/blog31.jpg",
    date: "12-07-2025",
    readTime: "6 min read",
    category: "Women's Mental Health",
    link: "/blogs/repetitive-thoughts-mental-wellness"
  },
  {
    id: "4",
    title: "The Digital Dilemma: Social Media and Mental Health in India",
    excerpt: "Social media has made India one of the most connected countries in the world. Apps such as Instagram, X (formerly Twitter), Snapchat, Moj, and WhatsApp are not applications they are where we socialize, discover things, shop, and form identities. But as the glow of screens gets brighter, a shadow on mental health gets longer. Anxiety, depression, burnout, body dissatisfaction, and loneliness are increasingly being associated with our online lives. But not all is doom. As Brene Brown sagely pointed out:",
    slug: "building-accessible-web-apps",
    imageUrl: "/blogs/blog41.jpg",
    date: "28-07-2025",
    readTime: "10 min read",
    category: "Social Media and Mental Health",
    link: "/blogs/social-media-mental-health-india"
  }
  ,{
    id: "5",
    title: "Mental Health in Today's Population: An Urgent Wake-Up Call",
    excerpt: "Mental health, once spoken of in hushed tones, is now recognized as a cornerstone of overall well-being. The World Health Organization (WHO, 2018) defines mental health not just as the absence of illness, but as a state in which individuals realise their potential, handle the normal stresses of life, work productively, and contribute to their community. Yet, in today's fast-paced, hyperconnected world, sustaining good mental health has become a serious challenge.",
    slug: "mental-health-in-today-s-population-an-urgent-wake-up-call",
    imageUrl: "/blogs/blog51.jpg",
    date: "07-08-2025",
    readTime: "10 min read",
    category: "Mental Health & Awareness",
    link: "/blogs/mental-health-crisis-india"
  }
  ,{
    id: "6",
    title: "Occupational Stress and Mental Health: Understanding the Challenge and Finding a Way Forward",
    excerpt: "Occupational stress has been called a \"modern epidemic\" by both the United Nations and the World Health Organization, reflecting its overwhelming prevalence and impact across workplaces worldwide. While every profession has its unique challenges, the underlying principles of stress and mental health hold critical lessons for everyone in the working world.",
    slug: "occupational-stress-and-mental-health-understanding-the-challenge-and-finding-a-way-forward",
    imageUrl: "/blogs/blog61.jpg",
    date: "10-09-2025",
    readTime: "12 min read",
    category: "Occupational Health",
    link: "/blogs/occupational-stress-and-mental-health"
  }
  ,{
    id: "7",
    title: "Boost Productivity with Employee Wellness Programs | Saarthi Sangha",
    excerpt: "In today’s dynamic and demanding work environments, organizations are increasingly recognizing that employee well-being is not just a moral responsibility—it’s a strategic advantage. One of the most effective ways to support workforce health and engagement is through a structured Employee Wellness Program. But what exactly does this entail, and why is it essential for modern businesses?",
    slug: "occupational-stress-and-mental-health-understanding-the-challenge-and-finding-a-way-forward",
    imageUrl: "/blogs/72.jpg",
    date: "05-10-2025",
    readTime: "8 min read",
    category: "wellness Program",
    link: "/blogs/what-is-employee-wellness-program"
  }
];