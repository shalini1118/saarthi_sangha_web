import {
  BrainCircuit,
  Stethoscope,
  TrendingUp,
  TrendingDown,
  HeartPulse,
  BabyIcon,
  LucideIcon,
  Baby,
  HelpCircle,
  PowerCircle,
  User2,
} from "lucide-react";

export interface BundleWhyHelpful {
  why: string;
  point: string[];
}

export interface BundleInclude {
  type: string;
  sessions: number;
  duration: string;
  details: string[];
}
export interface BundleLastDescription {
  heading: string;
  paragraph: string;
}
export interface Bundle {
  templateId: number;
  id: string;
  title: string;
  image?: string;
  tagline: string;
  description: string;
  whyHelpful: BundleWhyHelpful;
  includes: BundleInclude[];
  lastDesscription: BundleLastDescription;
  who: {
    heading: string;
    points: string[];
  };
  takeStep: string;
  quote: string;
  cta: string;
  Icon: LucideIcon;
  originalPrice: number;
  discountedPrice: number;
  isPopular?: boolean;
}

export const bundles: Bundle[] = [
  //   {
  //     id: "cancer-care",
  //     title: "Cancer Caregiver & Patient Bundle",
  //     tagline:
  //       "Cancer isn't just a physical battle—it's an emotional journey for patients and their loved ones alike.",
  //     description:
  //       "At times, the fear, stress, and endless decisions can feel overwhelming. Whether you're a patient facing treatment or a caregiver standing strong for someone you love, you deserve support that goes beyond medical care. That's why we created the Cancer Caregiver & Patient Bundle a dedicated program designed to help both patients and caregivers find emotional strength, clarity, and practical tools for navigating this journey together.",
  //     whyHelpful: {
  //       why: "Cancer treatment can bring a flood of emotions: fear, fatigue, guilt, hope, and uncertainty. It affects how you think, how you feel, and even how your body responds to treatment. This bundle helps you:",
  //       point: [
  //         "Feel supported emotionally, instead of facing challenges alone",
  //         "Reduce stress and anxiety, which can influence recovery",
  //         "Make informed and mindful decisions, especially about complex treatments or major surgeries",
  //         "Stay physically strong and nourished, to better cope with treatment side effects",
  //         "Strengthen relationships, so caregivers and patients can support each other instead of feeling isolated",
  //       ],
  //     },
  //     includes: [
  //       {
  //         type: "Psychological Support",
  //         sessions: 4,
  //         duration: "2 Months",
  //         details: [
  //           "Cope with emotions like fear, sadness, or anxiety",
  //           "Build resilience to manage daily challenges",
  //           "Learn mindfulness techniques to stay calm and focused, especially during big treatment decisions like surgery",
  //           "Create space for healing and mutual support between patient and caregiver",
  //         ],
  //       },
  //       {
  //         type: "Nutritional Support",
  //         sessions: 3,
  //         duration: "1-1.5 Months",
  //         details: [
  //           "Plan meals that aid recovery and manage treatment side effects",
  //           "Maintain strength and energy levels",
  //           "Learn how proper nutrition supports immunity and overall well-being at every stage of cancer care",
  //         ],
  //       },
  //     ],
  //     lastDesscription: {
  //       heading: "For Patients and Caregivers Alike",
  //       paragraph:
  //         "This bundle is thoughtfully designed for both patients and caregivers because cancer affects everyone connected to it. Caregivers often carry invisible stress, fatigue, and fear. Patients may feel pressure to stay positive even while struggling inside. This program ensures no one walks this path alone.",
  //     },
  //     who: {
  //       heading: "For Patients and Caregivers Alike",
  //       points: [
  //         "This bundle is thoughtfully designed for both patients and caregivers because cancer affects everyone connected to it.",
  //         "Caregivers often carry invisible stress, fatigue, and fear",
  //         "Patients may feel pressure to stay positive even while struggling inside.",
  //         "This program ensures no one walks this path alone.",
  //       ],
  //     },
  //     takeStep:
  //       "Support and hope are available for both patients and caregivers. Let's help you find clarity, strength, and a sense of control during this challenging time.",
  //     quote:
  //       "It's not just about fighting cancer—it's about living fully, every step of the way.",
  //     cta: "Are you ready to feel stronger and more supported?",
  //     Icon: Stethoscope,
  //     originalPrice: 10500,
  //     discountedPrice: 4200,
  //   },
  {
    templateId: 1,
    id: "mental-wellness",
    title: "Mental Wellness Starter Pack",
    image:"/bundel/mental-wellness.jpg",
    tagline:
      "When was the last time you truly felt calm, clear-headed, and full of energy?",
    description:
      "Modern life often leaves us stressed, anxious, or simply running on empty. The demands of work, family, and constant responsibilities can take a toll on your mind and body, leaving you exhausted, irritable, or overwhelmed. If you're feeling like this, the Mental Wellness Starter Pack is here for you.",
    whyHelpful: {
      why: "Mental health and physical health are deeply connected. Stress, anxiety, and burnout don't just affect your mind—they can disrupt your sleep, digestion, hormones, immunity, and overall energy levels. Left unaddressed, these struggles can spiral into more severe mental or physical health issues. This pack is designed to help you:",
      point: [
        "Understand your emotions and why you're feeling overwhelmed",
        "Develop practical tools to manage stress, anxiety, and emotional ups and downs",
        "Learn how food and nutrition can stabilize your mood, support brain health, and give you steady energy",
        "Feel calmer and more in control of your daily life",
        "Take preventive care so stress doesn't escalate into more serious mental health concerns",
      ],
    },
    includes: [
      {
        type: "Psychological Support",
        sessions: 5,
        duration: "1 to 2 months (45 - 50 mintues per session)",
        details: [
          "Talk openly about your feelings and struggles in a safe, non-judgmental space",
          "Identify triggers of stress, anxiety, or burnout",
          "Learn evidence-based coping strategies and practical tools to handle emotional challenges",
          "Create personalized goals for improving mental well-being",
        ],
      },
      {
        type: "Nutritional Support",
        sessions: 2,
        duration: "1 to 2 months (30 mintues per session)",
        details: [
          "Understand how nutrition directly impacts mood, sleep, and energy",
          "Create a food plan tailored to support mental health, focusing on balanced meals, stable blood sugar, and key nutrients for brain health",
          "Get guidance for managing stress-related habits like emotional eating, sugar cravings, or skipped meals",
        ],
      },
    ],
    lastDesscription: {
      heading: "",
      paragraph: "",
    },
    who: {
      heading: "Who Should Consider This Pack?",
      points: [
        "Feel persistently stressed, anxious, or emotionally drained",
        "Notice fatigue, low motivation, or trouble concentrating",
        "Want to prevent burnout before it becomes severe",
        "Believe in a holistic approach that cares for both mind and body",
        "Are ready to invest in feeling better for yourself and those you care for.",
      ],
    },
    takeStep:
      "Counselling nurtures your mind. Nutrition fuels your body. Together, they help you feel deeply well inside and out. Don't wait until stress turns into a bigger health challenge. Let's help you refill your cup.",
    quote: "Taking care of you is not selfish—it's survival.",
    cta: "Are you ready to start feeling like yourself again?",
    Icon: BrainCircuit,
    originalPrice: 8000,
    discountedPrice: 3600,
    isPopular: true,
  },
  {
    templateId: 2,
    id: "pre-pregnancy-wellness",
    title: "Pre-Pregnancy Wellness Pack",
    image: "/bundel/pre-pragnancy.jpg",
    tagline: "Planting the Seed of Parenthood Starts Within.",
    description:
      "The Pre-Pregnancy Wellness Pack supports emotional readiness, hormonal balance, and nutritional health to create the ideal foundation for conception. It nurtures mind, meal, and meaning—before the journey begins.",
    whyHelpful: {
      why: "Because conception is deeply influenced by mental clarity, emotional safety, and nutritional readiness. This pack ensures your body and mind are aligned before stepping into pregnancy with confidence.",
      point: [
        "Mental Readiness: Reduces anxiety, supports hormonal alignment, and enhances emotional resilience through psychological guidance.",
        "Nutritional Support: Optimizes micronutrient levels and gut health to support fertility, mood balance, and prenatal foundations.",
        "Personal Empowerment: Helps individuals feel informed, confident, and emotionally grounded in a highly personal phase of life.",
      ],
    },
    includes: [
      {
        type: "Psychological Support",
        sessions: 4,
        duration: " 1 to 2 months (45 - 50 mintues per session)",
        details: [
          "Session 1: Mindset Mapping - Understanding your emotional state about motherhood, identifying stressors, anxiety, fears around conception, addressing past trauma or miscarriage anxiety (if any), tools to regulate stress & self-doubt.",
          "Session 2: Identity & Life Transition - Exploring 'Who am I beyond the idea of a mother?', expectations vs reality of becoming a parent, role of social/family pressure & boundaries.",
          "Session 3: Couple/Support System Work (Optional with partner) - Communication styles around planning pregnancy, shared fears, lifestyle alignment, intimacy and stress, mapping emotional support roles.",
          "Session 4: Motivation & Mental Health Planning - Building a resilience toolkit, what to do when things don’t go as planned, setting boundaries for well-being during the journey.",
        ],
      },
      {
        type: "Nutritional Support",
        sessions: 3,
        duration: "1 to 2 months (30 mintues per session)",
        details: [
          "Session 1: Nutritional Foundations for Conception - Blood reports review (if available), nutrient gaps (Iron, B12, D, Folate, Omega-3), food relationship and eating habits assessment, PCOS/thyroid/hormonal condition-specific tweaks.",
          "Session 2: Hormone & Gut Health Optimization - Anti-inflammatory eating, fiber, protein & healthy fat balance, snack & sugar management, gut health for mood & immunity.",
          "Session 3: Lifestyle, Supplements & Fertility Habits - Understanding the role of sleep, hydration, and caffeine, prenatal supplements & when to start, eating with your cycle (if applicable), guidance on weight (if weight loss/gain is needed).",
        ],
      },
    ],
    lastDesscription: {
      heading: "",
      paragraph: "",
    },
    who: {
      heading: "Who Should Consider This Pack?",
      points: [
        "Women with PCOS, hormonal imbalance, or irregular cycles",
        "Couples planning their first child with emotional + nutritional readiness",
        "Individuals healing from stress, anxiety, or past fertility loss",
        "Users with gut issues, nutrient deficiencies, or digestion concerns",
        "Working professionals balancing conception and lifestyle stress",
        "Anyone seeking holistic support before assisted reproduction or natural planning",
      ],
    },
    takeStep:
      "Counselling steadies your emotions. Nutrition strengthens your cycle. Together, they help you feel truly ready—physically and mentally—for the journey ahead. Don’t wait until doubts cloud your dream. Let’s nurture your confidence from within.",
    quote:
      "Conception is not the beginning of life—it’s the continuation of self-care, purpose, and quiet courage.",
    cta: "Are you ready to start feeling like yourself again?",
    Icon: Baby,
    originalPrice: 8000,
    discountedPrice: 3600,
    isPopular: true,
  },
  {
    templateId: 3,
    id: "post-pregnancy-wellness",
    title: "Post-Pregnancy Wellness Pack",
    image: "/bundel/post-pregnancy.jpg",
    tagline: "Healing begins gently—body, mind, and nourishment together.",
    description:
      "The New Mother Renewal Pack is a holistic care bundle designed to support emotional recovery, nutritional restoration, and identity rebuilding after childbirth. It nurtures your physical strength, mental clarity, and emotional resilience in the fourth trimester and beyond.",
    whyHelpful: {
      why: "Because recovery isn’t just about your body—it’s about reclaiming your mind, mood, and sense of self.",
      point: [
        "🧠 Mental Well-being: Supports mood changes, anxiety, and self-worth through gentle counselling",
        "🩺 Hormonal & Nutritional Recovery: Addresses fatigue, gut health, lactation, and sleep through personalized nutrition",
        "🪞 Identity & Relationship Support: Helps you navigate new roles, relationships, and boundaries with compassion",
        "💪 Sustainable Care: Offers realistic strategies for energy, hydration, and joy in your everyday rhythm",
      ],
    },
    includes: [
      {
        type: "Psychological Support",
        sessions: 4,
        duration: "1 to 2 months (45- 50 minutes per session) ",
        details: [
          "Session 1: The New Normal - Identifying emotional shifts post-delivery, normalizing baby blues, identifying signs of PPD, journaling triggers and mood swings, creating a space for venting without guilt.",
          "Session 2: Body Image & Self-Worth - Navigating the pressure to 'bounce back', addressing internalized shame around appearance or weight, gentle CBT-based body image work, exploring self-identity beyond motherhood.",
          "Session 3: Relationships & Boundaries - Changing dynamics with partner/family, learning to ask for help without guilt, communication boundaries with extended family, intimacy after childbirth (physical/emotional).",
          "Session 4: Finding Yourself Again - Reclaiming autonomy & hobbies, managing 'mom guilt' and identity shifts, rebuilding confidence, joy, and direction, planning long-term mental well-being.",
        ],
      },
      {
        type: "Nutritional Support",
        sessions: 3,
        duration: "1 to 2 months (30 minutes per sesssion)",
        details: [
          "Session 1: Replenishing Nutrition Stores - Blood reports review (Iron, B12, calcium, D3, hemoglobin), supporting lactation (if applicable), energy-boosting food planning, identifying cravings vs deficiencies.",
          "Session 2: Balancing Hormones & Fatigue - Anti-inflammatory meal planning, sugar and cortisol regulation, balancing meals for sleep, mood & energy, handling emotional/stress eating.",
          "Session 3: Realistic Meal Planning - One-hand meals for new moms, snack planning for late-night feeds, tracking water and micronutrient intake, simple, sustainable meal prep strategies.",
        ],
      },
    ],
    lastDesscription: {
      heading: "",
      paragraph: "",
    },
    who: {
      heading: "Who It's For",
      points: [
        "🤱 New mothers (0–18 months postpartum)",
        "😔 Women managing baby blues, anxiety, or identity loss",
        "🧘‍♀️ Mothers recovering from C-section or chronic fatigue",
        "🍼 Breastfeeding mothers needing energy-rich nutrition",
        "💑 Partners wanting to support their loved one’s recovery",
        "🧠 Anyone feeling overwhelmed in early motherhood and seeking emotional clarity",
      ],
    },
    takeStep:
      "Counselling helps you process emotions you didn’t expect. Nutrition rebuilds the energy you didn’t know you lost. Together, they renew your sense of self, so you can care without burning out.",
    quote:
      "“Motherhood isn’t just about becoming someone new—it’s about holding space for who you’ve always been.”",
    cta: "Are you ready to start your healing journey?",
    Icon: BabyIcon,
    originalPrice: 8000,
    discountedPrice: 3600,
    isPopular: true,
  },
  {
    templateId: 4,
    id: "weight-loss",
    title: "Weight Loss Wellness Pack",
    image: "/bundel/weight-loss.jpg",

    tagline:
      "Weight loss isn't just about food or numbers on a scale—it's about how you feel, inside and out.",
    description:
      "Struggling with weight can leave you feeling frustrated, exhausted, or defeated. Emotional eating, cravings, and a sluggish metabolism can make every diet feel like a never-ending battle. But sustainable weight loss shouldn't be punishing—it should feel empowering and achievable. That's why we created the Weight Loss Wellness Pack—a holistic program designed to help you understand your relationship with food, heal emotional triggers, and build a healthier, happier lifestyle.",
    whyHelpful: {
      why: "Many weight loss programs focus only on diet or exercise, overlooking the emotional reasons why we eat the way we do. Stress, loneliness, boredom, or low self-esteem can all lead to emotional eating and cycles of guilt and restriction. This pack helps you break free from that cycle by addressing both the mind and the body. It's not just about losing weight—it's about:",
      point: [
        "Understanding emotional triggers behind eating habits",
        "Building a healthier, kinder relationship with food",
        "Learning sustainable nutrition strategies instead of fad diets",
        "Boosting energy levels and metabolism in healthy ways",
        "Maintaining motivation and self-compassion throughout your journey",
      ],
    },
    includes: [
      {
        type: "Psychological Support",
        sessions: 3,
        duration: "1 to 2 months (45- 50 minutes per session) ",
        details: [
          "Explore emotional patterns that influence eating behaviors",
          "Learn tools to manage stress, cravings, and emotional eating",
          "Develop self-compassion and motivation for sustainable change",
          "Create mindset shifts for long-term weight loss success",
        ],
      },
      {
        type: "Nutritional Support",
        sessions: 3,
        duration: "1 to 2 months (30 minutes per sesssion)",
        details: [
          "Receive a personalized eating plan that fits your body's needs and your lifestyle",
          "Learn how to balance meals to keep you full, satisfied, and energized",
          "Get guidance on portion sizes, meal timing, and managing cravings",
          "Discover how proper nutrition can boost metabolism and support weight loss in a healthy, sustainable way",
        ],
      },
    ],
    lastDesscription: {
      heading: "",
      paragraph: "",
    },
    who: {
      heading: "Who Should Consider This Pack?",
      points: [
        "You’ve tried multiple diets without lasting results",
        "You struggle with emotional eating or food guilt",
        "Your metabolism feels sluggish or your energy is low",
        "You want to lose weight in a healthy, sustainable way",
        "You’re ready to address both the mental and physical sides of weight loss",
      ],
    },
    takeStep:
      "Small steps today can transform your tomorrow. Let's help you find confidence, balance, and joy in your weight loss journey.",
    quote: "You deserve to feel good in your body and your mind.",
    cta: "Are you ready to start your healthier, happier chapter?",
    Icon: TrendingDown,
    originalPrice: 8000,
    discountedPrice: 3000,
  },
  {
    templateId: 5,
    id: "weight-gain",
    title: "Weight Gain & Nourishment Pack",
    image: "/bundel/weight-gain.jpg",
    tagline:
      "Healthy weight gain isn't just about adding numbers on the scale—it's about feeling strong, confident, and full of life.",
    description:
      "Whether you're recovering from illness, struggling with a naturally low weight, or aiming to build healthy muscle, gaining weight the right way can feel challenging and sometimes emotionally exhausting. Many people face frustration, worry, or low self-esteem when their bodies don't reflect how they want to feel inside. That's why we created the Weight Gain & Nourishment Pack—a holistic program designed to help you nourish your body and uplift your mind so you can gain weight healthfully and sustainably.",
    whyHelpful: {
      why: "Weight gain can be just as emotionally and physically challenging as weight loss. People often feel: Frustrated with a fast metabolism or difficulty putting on healthy weight; Self-conscious about appearing too thin or weak; Anxious after illness or medical treatments that led to significant weight loss; Overwhelmed about how to eat more without feeling uncomfortable or bloated. This pack helps you tackle these challenges from both the mental and physical angles, making it easier to:",
      point: [
        "Overcome mental barriers and negative self-talk about your body",
        "Build self-esteem and confidence throughout your weight gain journey",
        "Create a balanced nutrition plan tailored to your unique body and goals",
        "Gain weight in a healthy, sustainable way—not just by adding empty calories",
        "Feel energized and strong rather than sluggish or uncomfortable",
      ],
    },
    includes: [
      {
        type: "Psychological Support",
        sessions: 3,
        duration: "1 to 2 months (45- 50 minutes per session) ",
        details: [
          "Explore emotional or mental blocks preventing healthy weight gain",
          "Build self-esteem and a positive body image",
          "Develop coping tools to handle social pressure, anxiety, or low confidence",
          "Set clear, personal goals for your weight gain journey",
        ],
      },
      {
        type: "Nutritional Support",
        sessions: 3,
        duration: "1 to 2 months (30 minutes per sesssion)",
        details: [
          "Receive a personalized meal plan based on your body's needs and your specific goals (e.g. muscle gain, recovery from illness)",
          "Learn how to increase calorie intake safely and comfortably",
          "Discover nutrient-dense foods that promote healthy weight gain without excessive fat gain",
          "Get practical tips for meal timing, portion sizes, and managing appetite changes",
        ],
      },
    ],
    lastDesscription: {
      heading: "",
      paragraph: "",
    },
    who: {
      heading: "Who Should Consider This Pack?",
      points: [
        "Struggle with low body weight and want to gain in a healthy way",
        "Are recovering from an illness or medical treatment that caused weight loss",
        "Want to build lean muscle and strength",
        "Feel anxious, frustrated, or self-conscious about your weight",
        "Believe in a holistic approach that takes care of both your mind and your body",
      ],
    },
    takeStep:
      "Healthy weight gain is a journey and every step counts. Let's help you feel confident, strong, and nourished from the inside out.",
    quote: "You deserve to feel strong, confident, and energized.",
    cta: "Are you ready to start building yourself up? Let's do it together!",
    Icon: TrendingUp,
    originalPrice: 8000,
    discountedPrice: 3000,
  },
  {
    templateId: 6,
    id: "chronic-illness",
    title: "Chronic Illness Recovery Pack",
    image: "/bundel/cronic-illness.jpg",

    tagline:
      "Living with a chronic illness isn't just about managing physical symptoms—it's an emotional journey, too.",
    description:
      "Whether you're dealing with diabetes, PCOS, thyroid issues, IBS, or other long-term health conditions, the daily demands can feel relentless. From constant fatigue and physical discomfort to anxiety about health and the future, chronic illness can deeply affect your mind, body, and spirit. That's why we created the Chronic Illness Recovery Pack—a holistic approach to help you feel better, stronger, and more in control.",
    whyHelpful: {
      why: "Chronic illnesses don't just challenge your body—they test your mental resilience. It's common to feel: Frustrated by physical symptoms that disrupt daily life; Anxious about long-term health risks and medical appointments; Stuck in cycles of restrictive diets without knowing what's truly right for your body; Emotionally exhausted from trying to stay 'strong' all the time. Left unaddressed, this stress can worsen physical symptoms and make your condition harder to manage. The Chronic Illness Recovery Pack is designed to help you:",
      point: [
        "Manage stress and emotional ups and downs related to chronic health",
        "Feel seen and supported in a safe, compassionate space",
        "Gain confidence in making lifestyle and food choices that support your health",
        "Learn practical strategies for dealing with flare-ups, fatigue, and frustration",
        "Reconnect with hope and self-worth, because you are more than your illness",
      ],
    },
    includes: [
      {
        type: "Psychological Support",
        sessions: 4,
        duration: "1 to 2 months (45- 50 minutes per session) ",
        details: [
          "Talk through the emotional toll of living with a chronic condition",
          "Identify patterns of stress, worry, or low mood that impact your health",
          "Learn coping skills and mindset tools to help you stay resilient",
          "Build confidence to navigate doctor visits, medical decisions, and daily challenges",
        ],
      },
      {
        type: "Nutritional Support",
        sessions: 3,
        duration: "1 to 2 months (30 minutes per sesssion)",
        details: [
          "Get clear, personalized nutrition guidance for your specific condition",
          "Learn how food choices can reduce symptoms, inflammation, or discomfort",
          "Understand how to balance nutrition without extreme restrictions or fear",
          "Create sustainable eating plans that fit your lifestyle and medical needs",
        ],
      },
    ],
    lastDesscription: {
      heading: "",
      paragraph: "",
    },
    who: {
      heading: "Who Should Consider This Pack?",
      points: [
        "Have a chronic health condition like diabetes, PCOS, thyroid disorders, IBS, or others",
        "Feel overwhelmed balancing physical symptoms and emotional health",
        "Struggle with anxiety, low mood, or frustration related to your illness",
        "Want a holistic plan that cares for both mind and body",
        "Are ready to reclaim a sense of control and hope in your health journey",
      ],
    },
    takeStep:
      "Healing is a journey—not a race. Let us help you build resilience, find balance, and feel empowered in your daily life.",
    quote: "You deserve support, not just treatment.",
    cta: "Are you ready to keep moving forward on your path to better health?",
    Icon: HeartPulse,
    originalPrice: 9000,
    discountedPrice: 4200,
  },
  {
    templateId: 7,
    id: "youth-mental",
    image: "/bundel/youth-mental-nutrition.jpg",
    title: "Youth Mental Health & Nutrition Pack",
    tagline:
      "Being a  young adult can feel like carrying the weight of the world on your shoulders.",
    description:
      "From exams and friendships to social media pressures and future plans, life in your  twenties is full of challenges. Anxiety, stress, or low self-esteem can leave you feeling drained, confused, or alone. Yet you deserve to feel confident, balanced, and strong inside and out. That's why we created the Youth Mental Health & Nutrition Pack—a supportive, holistic program designed to help young people thrive.",
    whyHelpful: {
      why: "Young people today face more mental health challenges than ever before. It's normal to feel: Overwhelmed by school, college, or career choices; Anxious about friendships, relationships, or fitting in; Exhausted from social media comparisons and constant 'online life'; Unsure how to keep up energy or feel good in your own skin. Sometimes, these feelings become so intense they interfere with sleep, studies, relationships, or daily happiness. The Youth Mental Health & Nutrition Pack can help you:",
      point: [
        "Understand your emotions and why you're feeling stressed or anxious",
        "Learn tools to manage anxiety, low mood, and negative thoughts",
        "Develop confidence and self-esteem, both socially and personally",
        "Discover how nutrition affects your mood, energy, and mental health",
        "Build healthy habits that support your mind and body for the long term",
      ],
    },
    includes: [
      {
        type: "Psychological Support",
        sessions: 4,
        duration: "1 to 2 months (45- 50 minutes per session) ",
        details: [
          "Talk openly about stress, worries, or low mood in a safe, judgement-free space",
          "Learn coping skills for anxiety, overthinking, or negative self-talk",
          "Build confidence, improve social skills, and strengthen resilience",
          "Set personal goals for mental wellbeing and self-growth",
        ],
      },
      {
        type: "Nutritional Support",
        sessions: 3,
        duration: "1 to 2 months (30 minutes per sesssion)",
        details: [
          "Understand how certain foods can boost mood, focus, and overall health",
          "Learn what to eat (and what to avoid) during times of stress or low energy",
          "Get personalized nutrition plans that fit a busy student or young adult lifestyle",
          "Break free from unhealthy eating habits driven by stress or emotions",
        ],
      },
    ],
    lastDesscription: {
      heading: "",
      paragraph: "",
    },
    who: {
      heading: "Who Should Consider This Pack?",
      points: [
        "Feel anxious, stressed, or overwhelmed",
        "Struggle with low self-esteem or confidence",
        "Want to feel healthier and more energetic",
        "Believe in a holistic approach that takes care of both mind and body",
        "Are ready to talk and learn tools to improve their mental wellbeing",
      ],
    },
    takeStep:
      "You deserve to enjoy this phase of life feeling strong, balanced, and supported. Let's help you discover your confidence, manage stress, and build habits that help you shine.",
    quote:
      "Taking care of yourself is the first step to creating the life you want.",
    cta: "Are you ready to feel your best?",
    Icon: Stethoscope,
    originalPrice: 8000,
    discountedPrice: 3600,
  },
  {
    "templateId": 8,
    "id": "elderly-care",
    "image": "/bundel/elder-care.jpg",
    "title": "Elderly Care Health & Nutrition Pack",
    "tagline": "Aging with strength, dignity, and emotional support.",
    "description": "As we age, it's not just our bodies that need care our minds and emotions do too. Many older adults face unique challenges like chronic conditions, reduced mobility, loneliness, or dietary issues. The Elderly Care Health & Nutrition Pack is designed to support the emotional and nutritional well-being of seniors in a compassionate, holistic way.",
    "whyHelpful": {
      "why": "Well-being is ageless. Every stage of life deserves care.",
      "point": [
        "Offers emotional support for dealing with loneliness, grief, anxiety, or fear of dependency",
        "Helps in managing chronic health conditions and building emotional resilience",
        "Provides easy-to-follow nutrition tailored to aging bodies",
        "Encourages greater independence and self-care habits",
        "Enhances quality of life through integrated psychological and dietary support"
      ]
    },
    "includes": [
      {
        "type": "Psychological Support",
        "sessions": 4,
        "duration": "45–50 minutes per session",
        "details": [
          "Focus on emotional adjustment, coping strategies, memory support, life review therapy, and stress management"
        ]
      },
      {
        "type": "Nutritional Support",
        "sessions": 2,
        "duration": "30 minutes per session",
        "details": [
          "Focus on dietary adjustments for immunity, bone health, digestion, and chronic condition support"
        ]
      }
    ],
    "lastDesscription": {
      "heading": "",
      "paragraph": ""
    },
    "who": {
      "heading": "Perfect For:",
      "points": [
        "Older adults feeling isolated or emotionally low",
        "Those managing chronic diseases like diabetes, arthritis, or heart conditions",
        "Caregivers looking to support elderly parents with holistic care"
      ]
    },
    "takeStep": "Growing old isn't a loss of youth, but a new stage of strength.",
    "quote": "Growing old isn't a loss of youth, but a new stage of strength.",
    "cta": "Ready to support your golden years with care?",
    "Icon": HelpCircle,
    "originalPrice": 8000,
    "discountedPrice": 3600
  },
  {
    "templateId": 9,
    "id": "menopause-care",
    "image": "/bundel/care-women.jpg",
    "title": "Menopause Care for Women",
    "tagline": "Navigate the change with confidence and clarity.",
    "description": "Menopause is more than a biological event it's a powerful transition. Many women experience mood swings, hot flashes, fatigue, brain fog, and identity shifts. Our Menopause Care Pack offers a safe space for understanding and managing these changes both mentally and physically.",
    "whyHelpful": {
      "why": "Change doesn't have to be scary it can be supported.",
      "point": [
        "Reduces anxiety, irritability, and emotional overwhelm",
        "Builds a positive self-image during body and mood changes",
        "Supports bone, hormonal, and metabolic health through diet",
        "Boosts emotional confidence and physical energy",
        "Reduces confusion and distress by offering a clear roadmap through menopause"
      ]
    },
    "includes": [
      {
        "type": "Psychological Support",
        "sessions": 4,
        "duration": "45–50 minutes per session",
        "details": [
          "Helps manage mood swings, identity transitions, emotional burnout, and sleep issues"
        ]
      },
      {
        "type": "Nutritional Support",
        "sessions": 2,
        "duration": "30 minutes per session",
        "details": [
          "Focus on foods that support hormone balance, reduce bloating, and boost metabolism and bone strength"
        ]
      }
    ],
    "lastDesscription": {
      "heading": "",
      "paragraph": ""
    },
    "who": {
      "heading": "Ideal For:",
      "points": [
        "Women approaching or going through perimenopause or menopause",
        "Anyone struggling with emotional instability or physical fatigue during the transition",
        "Those seeking a safe, non-judgmental space to understand and manage change"
      ]
    },
    "takeStep": "Your power doesn't pause it transforms.",
    "quote": "Your power doesn't pause it transforms.",
    "cta": "Ready to embrace this transition with support?",
    "Icon": PowerCircle,
    "originalPrice": 8000,
    "discountedPrice": 3600
  },
  {
    "templateId": 10,
    "id": "mens-wellness",
    "image": "/bundel/workplace-streess.jpg",
    "title": "Early Elder Men's Wellness + Workplace Stress Care Pack",
    "tagline": "Helping men over 40 find balance, clarity, and strength.",
    "description": "For men in their 40s and beyond, life can feel like a pressure cooker managing work, family, aging, and self-expectations. This dual-care pack supports early elder men by tackling both emotional burnout and health optimization.",
    "whyHelpful": {
      "why": "Strong doesn't mean silent. Real strength is in healing.",
      "point": [
        "Supports men facing career-related stress, life transitions, or health changes",
        "Combats emotional suppression, irritability, or chronic tension",
        "Optimizes nutrition for hormonal balance, strength, and energy",
        "Encourages men to talk, rest, and take proactive care of themselves"
      ]
    },
    "includes": [
      {
        "type": "Psychological Support",
        "sessions": 4,
        "duration": "45–50 minutes per session",
        "details": [
          "Addresses stress, burnout, anxiety, midlife transition concerns, and emotional regulation"
        ]
      },
      {
        "type": "Nutritional Support",
        "sessions": 2,
        "duration": "30 minutes per session",
        "details": [
          "Focuses on foods that improve testosterone levels, digestion, energy, and heart health"
        ]
      }
    ],
    "lastDesscription": {
      "heading": "",
      "paragraph": ""
    },
    "who": {
      "heading": "Who Should Consider This Pack?",
      "points": [
        "Men above 40 facing stress, burnout, or early health issues",
        "Professionals under high pressure who want better mental-physical synergy",
        "Men struggling with silence, emotional expression, or unaddressed fatigue"
      ]
    },
    "takeStep": "You don't need to reach a breaking point to start healing.",
    "quote": "You don't need to reach a breaking point to start healing.",
    "cta": "Ready to prioritize your well-being?",
    "Icon": User2,
    "originalPrice": 8000,
    "discountedPrice": 3600
  }
];

