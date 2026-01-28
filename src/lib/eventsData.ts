export type EventCategory =
  | "Community"
  | "Anxiety"
  | "Depression"
  | "Family Support"
  |"Parenting";

export interface Event {
  id: number;
  title: string;
  date: Date;
  time: string;
  duration?: string;
  category: EventCategory;
  description: string;

  imageUrl: string;
  venue?: string; // Optional field for physical events
  zoomLink?: string; // Optional field for online events
  isFree: boolean;
  audience?: string; // Optional field for target audience
  meetingLink?: string; // Optional field for meeting link
  instructor: {
    bio: string;
    name: string;
    profile: string;
    designation: string;
  }[];
  targetAudience: string;
}
export interface Instructor {
  name: string;
  designation?: string;
  bio: string;
  profile: string;
}

export const allEvents: Event[] = [
  {
    id: 1,
    title: "The Stress Epidemic: Understanding and Overcoming Its Impact",
    date: new Date(2025, 6, 13),
    time: "10:00 AM - 11:00 AM",
    category: "Anxiety",
    duration: "45 minutes",
    description:
      "Stress is an unavoidable part of life, but in today's fast-paced world, it can easily spiral out of control. When stress becomes chronic, it can significantly impact our physical and mental well-being.",
    imageUrl: "/events/webinar11.jpg",
    instructor: [
      {
        name: " Ms. Seema Rahman",
        designation: " Psychologist",
        profile: "/mentors/seema.jpg",

        bio: "A Gold Medalist in Clinical and Counselling Psychology, Ms. Rahman brings with her 20+ years of hands-on experience as a psychologist and counsellor. Her journey spans across esteemed organizations such as Imhappy, Crispminds, Mount Litera, DPS, Kidzee, Rameshwaram Group of Institutions, and TCS, where she has touched countless lives with her insight and empathy.",
      },
    ],
    audience: "General public, educators, caregivers, working professionals",
    isFree: true,
    venue: "Online",
    zoomLink: "https://zoom.us/j/1234567890",
    targetAudience:
      "General public, educators, caregivers, working professionals",
  },
  {
    id: 2,
    title: "Breaking Barriers: Building Confidence & Finding Your Voice",
    date: new Date(2025, 6, 27),
    time: "06:30 PM - 07:30 PM",

    category: "Anxiety",
    duration: "45 minutes",
    description:
      "To help you understand the psychological barriers that stop you from being confident and speaking up. Why Confidence is Affected?  What is Real Confidence? Self-Esteem & Inner VoiceBreaking . Inner Barriers ,Finding Your Voice",
    imageUrl: "/events/webinar2.jpg",
    instructor: [
      {
        name: " Ms. Syed Nilofar",
        designation: " Psychologist",
        profile: "/mentors/Syed.jpg",
        bio: "Ms. Syed Nilofar, Psychologist, Reiki Expert, VIMHANS Trained, with 17+ years of experience across India and abroad. With deep expertise in anxiety, depression, insomnia, relationship and menopause counseling, learning difficulties, and corporate stress—Ms. Nilofar offers multidimensional care rooted in psychology, energy therapies, and mind-body wellness.",
      },
    ],
    audience: "General public, educators, caregivers, working professionals",
    isFree: true,
    venue: "Online",
    zoomLink:
      "https://us06web.zoom.us/j/7905416447?pwd=SkPyREeKGAF0zQ5UUz8aEZMuCXH7vt.1&omn=84180177855",
    targetAudience:
      "General public, educators, caregivers, working professionals",
  },
  {
    "id": 3,
    "title": "Parenting Decoded: Raising Happy & Resilient Kids",
    "date": new Date(2025, 7, 17), // August is month 7 (0-indexed)
    "time": "11:00 AM - 12:00 AM",
    "category": "Parenting",
    "duration": "45 minutes",
    "description": "What you'll learn:\n Understanding your child\n Positive communication\n Screen time control\n Discipline with empathy\n Academic balance\n Mental health tips\n Parent self-care\n Encouraging life skills in children",
    "imageUrl": "/events/webinar3.jpg",
    "instructor": [
      {
        "name": "Mr. Utkarsh Srivastav",
        "designation": "Professional  Psychologist",
        "profile": "/mentors/utkarsh.jpg",
        "bio": "Hi, I'm Utkarsh Srivastava, a psychology professional and certified life skills trainer with a Master's degree and PG Diploma from Banaras Hindu University. I have diverse experience in counseling across educational, clinical, and community settings, helping individuals manage concerns like stress, anxiety, self-esteem, relationship issues, and emotional regulation. I've trained at RINPAS (Ranchi Institute of Neuro-Psychiatry & Allied Sciences), gaining valuable clinical exposure. Skilled in psychological assessment, individual and group counseling, and mental health education, I'm passionate about promoting well-being and conducting workshops on life skills and mental health awareness."
      }
    ],
    "audience": "Parents, caregivers, educators, and anyone involved in child-rearing",
    "isFree": true,
    "venue": "Online",
    "zoomLink": "https://us06web.zoom.us/j/89067039859?pwd=bzLboDlbJzGtDHwXaCakhn990QAfzo.1",
    "targetAudience": "Parents of children aged 2-18, teachers, and childcare professionals"
  }
];

export const faqData = [
  {
    id: "faq-1",
    question: "Are webinars recorded?",
    answer:
      "Yes, most of our webinars are recorded and made available to registered attendees and on our platform within 48 hours of the live session.",
  },
  {
    id: "faq-2",
    question: "Are attendance certificates provided?",
    answer:
      "Attendance certificates are provided for specific workshops and professional training series. Please check the details of each individual event.",
  },
  {
    id: "faq-3",
    question: "Are webinars free to attend?",
    answer:
      "Yes, the vast majority of our webinars and community events are completely free, thanks to the generous support of our donors and partners.",
  },
  {
    id: "faq-4",
    question: "Are CEUs provided?",
    answer:
      "Continuing Education Units (CEUs) are available for certain professional development events. This will be clearly stated on the event registration page.",
  },
];
