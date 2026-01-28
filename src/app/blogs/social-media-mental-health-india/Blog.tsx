"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  CalendarDays,
  Clock,
  TrendingUp,
  EyeOff,
  AlertTriangle,
  ChevronLeft,
  HeartPulse,
  Shield,
  Moon,
  ScrollText,
  Smile,
} from "lucide-react";
import { Variants } from "framer-motion";
import AuthorSection from "../../../components/blog/AuthorSection";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.42, 0, 0.58, 1],
    },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const authorDetails = {
  name: "Ms.Utkarsh Srivastav",
  role: "Professional Psychologist at Saarthi Sangha",
  socialHandle: "/find-psychologist/18",
  socialLink: "https://twitter.com/",
  avatar: "/mentors/utkarsh.jpg",
};

export default function DigitalDilemmaPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="max-w-screen px-4 md:px-10 lg:px-28 x:px-28 mx-auto mt-1">
        <motion.div
          whileHover={{ x: -3 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Button
            variant="ghost"
            className="px-2 py-2 -ml-2 text-gray-600 hover:text-primary"
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to All Blogs
          </Button>
        </motion.div>
      </div>
      <main className="max-w-screen px-4 md:px-10 lg:px-28 x:px-28 mx-auto py-6">
        {/* Hero Section */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.h1
            variants={fadeIn}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-4"
          >
            The Digital Dilemma: Social Media and Mental Health in India
          </motion.h1>
          <motion.div variants={fadeIn} className="mb-6">
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
              Digital Wellbeing
            </Badge>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="flex items-center gap-6 text-sm text-gray-500 mb-8"
          >
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>June 20, 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>10 min read</span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/5] w-full rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="/blogs/blog41.jpg"
              alt="Person staring at smartphone"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </motion.section>

        {/* Content Section */}
        <motion.article
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="prose prose-lg max-w-screen mx-auto"
        >
          <motion.p variants={fadeIn}>
            Social media has made India one of the most connected countries in
            the world. Apps such as Instagram, X (formerly Twitter), Snapchat,
            Moj, and WhatsApp are not applications they are where we socialize,
            discover things, shop, and form identities. But as the glow of
            screens gets brighter, a shadow on mental health gets longer.
            Anxiety, depression, burnout, body dissatisfaction, and loneliness
            are increasingly being associated with our online lives. But not all
            is doom. As <strong>Brene Brown</strong> sagely pointed out:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <p className="text-xl italic">
              &quot;Connection is why we&apos;re here; it is what gives purpose and
              meaning to our lives&quot;
              <span className="block mt-2 font-medium">— Brené Brown</span>
            </p>
          </motion.div>

          <motion.p variants={fadeIn}>
            Social media can be used to do some good if only we do it with some
            mindfulness.
          </motion.p>

          <Separator className="my-12" />

          {/* India&apos;s Digital Boom */}
          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <TrendingUp className="text-blue-500" size={28} />
            India&apos;s Digital Boom: A Double-Edged Sword
          </motion.h2>

          <motion.p variants={fadeIn}>
            India&apos;s digital explosion has democratized access to information,
            entertainment, and community. Affordable data and smartphones have
            connected millions who were once offline. But alongside the
            benefits, a subtler crisis has emerged. The National Institute of
            Mental Health and Neurosciences (NIMHANS) reports rising anxiety and
            depressive symptoms among youth, with social media being a
            significant contributor.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog42.jpg"
              alt="People using smartphones"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.p variants={fadeIn} className="font-semibold">
            Several digital behaviors are driving this crisis:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Endless Scrolling:</strong> Social media platforms are
                  created to engage the user, often for hours on end.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Comparison Culture:</strong> Envy is created through
                  seeing others&apos; highlight reels.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Information Overload:</strong> Notifications and
                  updates create mental exhaustion.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  <strong>Misinformation:</strong> Pop-psychology tips and false
                  news cause confusion and distress.
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <p className="text-xl italic">
              &quot;Clutter is expensive, and in the digital world, mental clutter is
              the most expensive of all.&quot;
              <span className="block mt-2 font-medium">
                — Cal Newport, Digital Minimalism
              </span>
            </p>
          </motion.div>

          <Separator className="my-12" />

          {/* The Trap of Doomscrolling */}
          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <EyeOff className="text-blue-500" size={28} />
            The Trap of Doomscrolling
          </motion.h2>

          <motion.p variants={fadeIn}>
            Doomscrolling became a household name with the COVID-19 pandemic but
            still holds true. It&apos;s the tendency to keep reading or scrolling
            through bad news, despite it deteriorating one&apos;s mental well-being.
          </motion.p>

          <motion.p variants={fadeIn}>
            In India, doomscrolling is driven by:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Sensationalized headlines on news websites</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Viral political arguments on social media</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  WhatsApp forwards, usually containing alarming (and sometimes
                  misleading) news
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            The outcome? Heightened anxiety, disrupted sleep, and a general
            feeling of being on edge.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 text-center"
          >
            <p className="text-lg">
              A study in the <strong>Asian Journal of Psychiatry (2023)</strong>{" "}
              titled{" "}
              <em>
                &quot;Social Media Use and Mental Health among Adolescents in India&quot;
              </em>{" "}
              recently concluded that heavy social media use each day has strong
              links to more anxiety, disturbed sleep, and lesser life
              satisfaction in Indian adults.
            </p>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <p className="text-xl italic">
              &quot;Just one small positive thought in the morning can change your
              whole day.&quot;
              <span className="block mt-2 font-medium">— Dalai Lama</span>
            </p>
          </motion.div>

          <Separator className="my-12" />

          {/* Body Image and Filter Culture */}
          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <AlertTriangle className="text-blue-500" size={28} />
            Body Image and Filter Culture
          </motion.h2>

          <motion.p variants={fadeIn}>
            The beauty ideal has been altered by social media in India. From
            filtered self-portraits to fitness trainers boasting perfect bodies,
            the virtual beauty code tends to project unrealistic perfection.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="relative aspect-[16/7] w-full rounded-xl overflow-hidden my-8 shadow-lg"
          >
            <Image
              src="/blogs/blog43.jpg"
              alt="Woman comparing herself to filtered image"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.p variants={fadeIn} className="font-semibold">
            Concerns:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  Rise in body dissatisfaction among young women and men
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Upbeat trend of photo-editing apps</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Connections to eating disorders and low self-esteem</span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            The Centre for Internet and Society cites that more than half of
            Indian youth users experience pressure to present themselves as
            perfect online. This pressure takes a toll on mental health,
            contributing to stress, anxiety, and skewed self-perception.
            Remember: <em> &quot;You are enough just as you are.&quot; - Meghan Markle</em>
          </motion.p>

          {/* Continue with all remaining sections... */}
          {/* Misinformation Maze */}
          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 mt-12 flex items-center gap-3"
          >
            <ScrollText className="text-blue-500" size={28} />
            Misinformation Maze
          </motion.h2>

          <motion.p variants={fadeIn}>
            Mental health awareness has increased, courtesy of social media. On
            the flip side is the deluge of unsubstantiated mental health
            information. Viral platforms are now filled with reels and posts
            regarding:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Toxic relationships</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Narcissists</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Gaslighting</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>High-functioning anxiety</span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            Although sensitizing us, such oversimplified stories can cause:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  Self-diagnosis in the absence of professional advice
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  Misinterpretation of intricate mental health conditions
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  More anxiety from thinking one has serious issues without
                  medical validation
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            Cal Newport, in Digital Minimalism, contends that social media used
            mindlessly divides our attention and breaks down emotional
            well-being. He promotes a more mindful, intentional digital
            existence. In India, stigma surrounding mental health is still a
            thing, and many would rather depend on material posted on the
            internet than consult professionals often making their despair
            worse.
          </motion.p>

          <Separator className="my-12" />

          {/* FOMO and Hustle Culture */}
          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <TrendingUp className="text-blue-500" size={28} />
            FOMO and Hustle Culture
          </motion.h2>

          <motion.p variants={fadeIn}>
            The other significant stressor in online existence is FOMO (Fear of
            Missing Out). Whether one is talking about parties, vacations,
            exercise competitions, or career success, social media presents a
            never-ending cavalcade of accomplishments. This promotes:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Self-doubt (&quot;Why am I not achieving more?&quot;)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Fear of being behind peers</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>
                  Insatiable quest for productivity, at the cost of mental
                  wellness
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            India&apos;s competitive school and professional environment exacerbates
            this issue. Most young people feel compelled to &quot;keep hustling,&quot; and
            as a result, experience stress and burnout.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <p className="text-xl italic">
              &quot;Comparison is the thief of joy.&quot;
              <span className="block mt-2 font-medium">
                — Theodore Roosevelt
              </span>
            </p>
          </motion.div>

          <Separator className="my-12" />

          {/* Sleep Disturbance and Mental Well-being */}
          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <Moon className="text-blue-500" size={28} />
            Sleep Disturbance and Mental Well-being
          </motion.h2>

          <motion.p variants={fadeIn}>
            Social media at night is responsible for revenge bedtime
            procrastination procrastinating sleep to take back personal time
            after the longness of the day. This habit:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Disturbs sleep patterns</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Increases tiredness</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Increases anxiety and irritability</span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            Good sleep hygiene is of utmost importance to mental health. For
            many Indians, however, scrolling through Instagram reels or YouTube
            shorts has become a nightly ritual at the expense of rest and
            recovery.
          </motion.p>

          <Separator className="my-12" />

          {/* The Social Media Paradox */}
          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <HeartPulse className="text-blue-500" size={28} />
            The Social Media Paradox
          </motion.h2>

          <motion.p variants={fadeIn}>
            Despite these challenges, social media is not inherently bad. It
            offers:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Connection with faraway friends and family</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Platforms for creativity and expression</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Access to mental health communities and resources</span>
              </li>
            </ul>
          </motion.div>

          <motion.p variants={fadeIn}>
            But balance is everything. The irony is that the same device that
            brings us together can also exhaust, distress, or isolate us if we
            use it blindly.
          </motion.p>
          {/* How to Protect Your Mental Health Online */}
          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 mt-12 flex items-center gap-3"
          >
            <Shield className="text-blue-500" size={28} />
            How to Protect Your Mental Health Online
          </motion.h2>

          <motion.p variants={fadeIn}>
            Digital well-being is about using technology with intention. Here&apos;s
            how to remain mentally well while remaining connected:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ol className="space-y-4 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                  1
                </span>
                <span>
                  <strong>Set Boundaries</strong>
                  <ul className="list-disc pl-6 mt-2 space-y-2">
                    <li>
                      Set limits on social media so that you don&apos;t spend hours
                      scrolling.
                    </li>
                    <li>Keep phones out of the bedroom to protect sleep.</li>
                    <li>Schedule social media-free hours each day.</li>
                  </ul>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                  2
                </span>
                <span>
                  <strong>Curate Your Feed</strong>
                  <ul className="list-disc pl-6 mt-2 space-y-2">
                    <li>
                      Unfollow accounts that trigger comparison or anxiety.
                    </li>
                    <li>
                      Follow diverse, body-positive, and authentic voices.
                    </li>
                    <li>
                      Seek credible mental health professionals for information.
                    </li>
                  </ul>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                  3
                </span>
                <span>
                  <strong>Fact-Check Before Sharing</strong>
                  <ul className="list-disc pl-6 mt-2 space-y-2">
                    <li>
                      Verify information through reliable sources like PIB Fact
                      Check.
                    </li>
                    <li>
                      Avoid forwarding sensational content without confirmation.
                    </li>
                  </ul>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                  4
                </span>
                <span>
                  <strong>Embrace JOMO (Joy of Missing Out)</strong>
                  <ul className="list-disc pl-6 mt-2 space-y-2">
                    <li>
                      Replace scrolling with hobbies reading, music, sports.
                    </li>
                    <li>
                      Accept that it&apos;s alright to not be involved in all trends.
                    </li>
                  </ul>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                  5
                </span>
                <span>
                  <strong>Talk About It</strong>
                  <ul className="list-disc pl-6 mt-2 space-y-2">
                    <li>Express emotions to close friends or relatives.</li>
                    <li>
                      Find professional assistance if online life is too much.
                    </li>
                    <li>
                      Attend online hygiene sessions provided by schools or
                      work.
                    </li>
                  </ul>
                </span>
              </li>
            </ol>
          </motion.div>

          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3"
          >
            <EyeOff className="text-blue-500" size={28} />
            Signs You May Need a Digital Detox
          </motion.h2>

          <motion.p variants={fadeIn}>
            Think about backing away from social media if:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 border border-blue-100"
          >
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>You feel low or nervous upon scrolling</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>You compare your life unfavorably to others&apos;.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>Your slumber is disturbed by late-night use.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500">&bull;</span>
                <span>You become suffocated by repeated notifications.</span>
              </li>
            </ul>
          </motion.div>
          <motion.p variants={fadeIn}>
            A digital detox, even just for a day, can reset your dynamic with
            technology and sharpen mental focus.{" "}
          </motion.p>
          {/* Final Thoughts */}
          <motion.h2
            variants={fadeIn}
            className="text-3xl font-bold text-gray-900 mb-6 mt-12 flex items-center gap-3"
          >
            <Smile className="text-blue-500" size={28} />
            Final Thoughts
          </motion.h2>

          <motion.p variants={fadeIn}>
            Social media is not going away but how we use it is up to us. It can
            bring us together, inspire and empower us or it can leave us
            isolated, drained, and harmed. Your value isn&apos;t measured by likes,
            followers, or hashtags. Your mental health is more important than
            algorithms or going viral. When you feel overwhelmed, keep in mind:
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="bg-blue-50 rounded-xl p-6 my-8 text-center"
          >
            <p className="text-2xl font-bold text-blue-600">
              &quot;You are never alone. You are eternally connected with everyone.&quot;
            </p>
          </motion.div>

          <motion.p variants={fadeIn}>
            Let us take back our online spaces and safeguard our mental health,
            scroll by thoughtful scroll.
          </motion.p>

          {/* References */}
          <motion.div variants={fadeIn} className="mt-12">
            <h3 className="text-xl font-semibold mb-4">Books Mentioned:</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>iGen - Jean Twenge</li>
              <li>Digital Minimalism -Cal Newport</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-2">Research Paper:</h3>
            <p>
              &quot;Social Media Use and Mental Health among Adolescents in India,&quot;
              Asian Journal of Psychiatry (2023)
            </p>
          </motion.div>
        </motion.article>
        <AuthorSection author={authorDetails} />
      </main>

      <Footer />
    </div>
  );
}
