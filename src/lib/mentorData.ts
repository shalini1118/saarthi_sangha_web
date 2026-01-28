// src/lib/mentorData.ts
export type MentorRole =
  | "Psychologist"
  | "Counsellor"
  | "Therapist"
  | "Life Coach"
  | "Mentor"
  | "Clinical Nutritionist & Health Coach"
  |"Clinical Psychologist";

export interface Mentor {
  id: number | string;
  name: string;
  photoUrl: string;
  role: MentorRole;
  experience: number;
  specialties: string[];
  bio: string;

  isExternal: boolean;
  discountedPrice: number;
  originalPrice: number;
  qualification: string;
  degree: string;
  about: string;
  rating: number;
  sessions: number;
}

export const mentors: Mentor[] = [
  {
    id: 4,
    name: "Ms. Manasi Chaudhary",
    photoUrl: "/mentors/manasi.jpg",
    role: "Psychologist",
    specialties: [
      "Anxiety",
      "Depression",
      "Stress Management",
      "Relationship Counselling",
      "Life Style Disorder Mangement",
    ],
    bio: "A psychologist with over 8+ years of experience, specializes in CBT, NLP, PCT, SFT for adults.",
    experience: 8,
    rating: 4.9,
    sessions: 1521,
    isExternal: false,
    discountedPrice: 600,
    originalPrice: 1500,
    qualification: "Phd in Psychology ",
    degree: "BA, MA ,PGD in Counselling , PhD in Psychology",
    about:
      "Hello, I am Manasi Chaudhary, a counselling psychologist specialising in Cognitive Behavioural Therapy, Neuro-Linguistic Programming, and person-centred counselling. I help individuals overcome anxiety, depression, workplace stress, marital issues, and emotional conflicts. My approach integrates evidence-based techniques with empathetic listening to build resilience, mental clarity, and emotional balance. Let us work together to unlock your strengths and create a more meaningful and fulfilling.",
  },
  {
    id: 5,
    name: "Ms. Rupanshi Mishra",
    photoUrl: "/mentors/rupansi2.jpg",
    role: "Psychologist",
    experience: 2,
    isExternal: false,
    rating: 4.9,
    sessions: 624,
    discountedPrice: 600,
    originalPrice: 1500,
    specialties: [
      "Self Identity",
      "Family Therapy",
      "Gender and Orientation",
      "Stress and Coping",
      "Anxiety",
      "Depression",
    ],
    bio: "A psychologist with over 2+ years of experience with approaches like CBT, PCT, SFT and EMT for adults.",
    qualification: "Psychologist",
    degree:
      " B.A ,M.A.  Counselling Psychology, and PG Diploma in Counselling and Family Therapy",
    about:
      "A psychologist that is there to provide a warm and judgement free environment for you, where you can feel heard and supported. Her expertise in using approaches that are emotion focused and solution focused help individuals going through stress, relationship issues and family issues navigate challenges and bring about meaningful changes.",
  },
  {
    id: 6,
    name: "Mr. Navneet Singh",
    photoUrl: "/mentors/navneet.jpg",
    role: "Mentor",
    experience: 5,
    discountedPrice: 600,
    originalPrice: 1500,
    isExternal: false,
    rating: 4.9,
    sessions: 0,
    specialties: ["Career Guidance", "Personal Development"],
    bio: "A career counselor with over 5 years of experience, helping individuals navigate their professional journey.",
    qualification: "",
    degree: "",
    about:
      "Experienced Project & Operations Manager | Digital Transformation Specialist With 23+ years of expertise in project management, operations, and digital transformation, I specialize in change management, process optimization, and software customization to drive efficiency and innovation. Skilled in PMO operations, financial reporting (turnover, cash flow), process mapping, and ERP implementation, I have successfully led digitization initiatives, developed custom software, and enhanced user-centric software solutions. Certified in PMP, PSM, Lean methodologies, and backed by a BE Mechanical & PGC from XLRI, I bring strategic leadership to organizational growth and transformation.",
  },
  {
    id: 1,
    name: "Mrs. Seema Rahman",
    photoUrl: "/mentors/seema.jpg",
    role: "Psychologist",
    specialties: ["CBT", "Anxiety", "Depression"],
    bio: "Gold Medalist with a Master's in Clinical and Counselling Psychology, Mrs. Seema Rahman brings over two decades of experience in mental health services.",
    experience: 20,
    isExternal: true,
    rating: 4.9,
    sessions: 1521,
    discountedPrice: 1500,
    originalPrice: 2500,
    qualification: "Senior Clinical Psychologist",
    degree: "M.A. in Clinical and Counselling Psychology (Gold Medalist)",
    about:
      "A Gold Medalist in Clinical and Counselling Psychology, Ms. Rahman brings with her 20+ years of hands-on experience as a psychologist and counsellor. Her journey spans across esteemed organizations such as Imhappy, Crispminds, Mount Litera, DPS, Kidzee, Rameshwaram Group of Institutions, and TCS, where she has touched countless lives with her insight and empathy. She has provided support to children, adolescents, parents, and individuals navigating the challenges of depression, anxiety, workplace stress, and relationship concerns. Her approach is rooted in self-awareness and holistic healing—offering not just therapy, but transformation.Her collaborations with schools, hospitals, and wellness organizations showcase her mission: to build safer, emotionally intelligent spaces for mental health.",
  },
  {
    id: 2,
    name: "Mrs.Syed Nilofar",
    photoUrl: "/mentors/Syed.jpg",
    role: "Psychologist",
    specialties: [
      "Reiki Expert",
      "Consulting Psychologist",
      "Anxiety",
      "Depression",
    ],
    bio: "Ms. Syed Nilofar, Psychologist, Reiki Expert, VIMHANS Trained, with 17+ years of experience across India and abroad. With deep expertise in anxiety, depression, insomnia, relationship and menopause counseling, learning difficulties, and corporate stress—Ms. Nilofar offers multidimensional care rooted in psychology, energy therapies, and mind-body wellness.",
    experience: 17,
    isExternal: true,
    rating: 4.9,
    sessions: 1521,
    discountedPrice: 1500,
    originalPrice: 2500,
    qualification: "Senior Clinical Psychologist",
    degree: "M.A. in Psychology",
    about:
      "Mrs. Syed Nilofar,Consulting Psychologist,Reiki Expert ,M.A. in Psychology – Mohan Lal Sukhadia University, Udaipur,17+ Years of Mental Health Experience Across India & Internationally Ms. Nilofar is a seasoned practitioner whose healing approach bridges clinical psychology with holistic wellness. Trained by VIMHANS, New Delhi, and certified by the International Association of Therapists (UK) in suicide prevention, she empowers individuals through mind-body therapies and intuitive counseling. Her work spans Mumbai, Bengaluru, Delhi, Udaipur—and even Dubai & Qatar—offering compassionate care for:Anxiety, Depression & Insomnia, Relationship & Menopause Counseling,Learning Disabilities & Concentration Issues,Corporate Mental Health & Career Guidance, Phobias, OCD, Trauma Healing & Past Life Therapy She integrates tools like Yog Nidra, Music Therapy, PMR, Hypnotherapy, Reiki, and Germany's patented Healy Device Technology to create deep emotional shifts. Her philosophy? care isn’t one-size-fits-all—it’s personal, purposeful, and powerful.",
  },
  {
    id: 3,
    name: "Utkarsh Srivastava",
    photoUrl: "/mentors/utkarsh.jpg",
    role: "Psychologist",
    specialties: [
      "Life Skills Trainer",
      "Clinical Counseling",
      "Stress & Anxiety",
      "Self-Esteem & Relationships",
    ],
    bio: "Mr. Utkarsh Srivastava is a Psychology Professional and Certified Life Skills Trainer with a Master's degree and PG Diploma from Banaras Hindu University. He has extensive experience in counseling across educational, clinical, and community settings, helping individuals manage stress, anxiety, self-esteem, relationships, and emotional regulation.",
    experience: 2,
    isExternal: false,
    rating: 4.9,
    sessions: 1221,
    discountedPrice: 600,
    originalPrice: 1500,
    qualification: "Psychologist",
    degree: "M.A. + PG Diploma (Psychology) - BHU",
    about:
      "Hi, I’m Utkarsh Srivastava, a psychology professional and certified life skills trainer with a Master’s degree and PG Diploma from Banaras Hindu University. I have diverse experience in counseling across educational, clinical, and community settings, helping individuals manage concerns like stress, anxiety, self-esteem, relationship issues, and emotional regulation. I’ve trained at RINPAS (Ranchi Institute of Neuro-Psychiatry & Allied Sciences), gaining valuable clinical exposure. Skilled in psychological assessment, individual and group counseling, and mental health education, I’m passionate about promoting well-being and conducting workshops on life skills and mental health awareness.",
  },
  {
    id: 7,
    name: "Ms. Dharkan Aggarwal",
    photoUrl: "/mentors/dharkan.jpg",
    role: "Clinical Nutritionist & Health Coach",
    specialties: [
      "Preventive & Lifestyle Healthcare",
      "Clinical Nutrition Strategy",
      "Weight & Diabetes Management",
      "Stress & Lifestyle Disorder Management",
      "Client Engagement & Motivation",
    ],
    bio: "Clinical Nutritionist & Health Coach with 8+ years of experience.",
    experience: 8,
    rating: 4.9,
    sessions: 1005,
    isExternal: true,
    discountedPrice: 1500,
    originalPrice: 2500,
    qualification: "M.Sc. Dietetics & Food Service Management",
    degree: "B.Sc. Home Science, National Diabetes Educator",
    about:
      "Hello, I am Dharkan Aggarwal, a clinical nutritionist and health coach with 8+ years of experience helping individuals achieve sustainable health goals through evidence-based nutrition, lifestyle counselling, and personalized coaching. My approach blends clinical insights with motivational counselling, making complex health journeys simpler and more actionable. I specialize in managing weight concerns, lifestyle disorders, and preventive wellness while ensuring patient-centric care and sustainable changes. Let us work together to transform your health journey into one that is structured, confident, and fulfilling.",
  },
  {
  "id": 8,
  "name": "Tanvi Jain",
  "photoUrl": "/mentors/tanvi.jpg",
  "role": "Clinical Psychologist",
  "experience": 8,
  "isExternal": true,
  "rating": 4.8,
  "sessions": 1100,
  "discountedPrice": 1000,
  "originalPrice": 2500,
  "specialties": [
    "Anxiety",
    "Mood related problems",
    "Relationship and couple related problems",
    "Psychiatric disorders"
  ],
  "bio": "Clinical Psychologist with CRR No.- A81235. A mental health professional with intensive training in dealing with psychological challenges.",
  "qualification": "Clinical Psychologist",
  "degree": "M.A. + PG Diploma (Psychology) ",
  "about": "Hi, I am Tanvi Jain, a Clinical Psychologist with CRR No.- A81235. I am a mental health professional with intensive training in dealing with psychological challenges like anxiety, mood related problems, relationship and couple related problems and other psychiatric disorders as well. I collaborate with clients to explore their goals, navigate challenges and foster self-awareness and personal growth. My practise reflects client-cenetred approach and is rooted in the belief that healing occurs through connection, acceptance and the freedom to express one's true self."
}
];
