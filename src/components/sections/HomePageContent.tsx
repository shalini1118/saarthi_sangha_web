import React from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Award, 
  ArrowRight,
  Calendar,
  Shield
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const SaarthiSanghaPlatform = () => {
    const router = useRouter()
  return (
    <div className="w-full bg-gradient-to-br from-blue-50 to-indigo-100 font-sans">
      {/* Hero Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              className="lg:w-2/3"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Saarthi Sangha Best Online Therapy & Counseling Platform
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Welcome to Saarthi Sangha, your trusted destination for online therapy, online counselling, and holistic online mental health services. As a leading platform connecting you with the best psychologists in Delhi NCR, we provide compassionate, expert-driven support to help you overcome life&apos;s challenges. From anxiety and depression to personal growth, our tailored solutions empower you to thrive, all from the comfort of your home.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Our online therapy services are designed to transform lives by offering personalized, accessible mental health care. At Saarthi Sangha, we combine the expertise of top-tier psychologists with innovative tools like AI-driven insights to address stress, relationships, or career hurdles. Whether you&apos;re in Delhi NCR or across India, our platform delivers confidential, effective support to foster resilience and emotional well-being. Start your journey today and discover why thousands trust us for their mental health needs.
              </p>
              <motion.button 
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-lg flex items-center gap-2 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={()=>router.push("/find-psychologist")}
              >
                Book Your Session <ArrowRight size={18} />
              </motion.button>
            </motion.div>
            <motion.div 
              className="lg:w-1/3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  height={1000}
                  width={1000}
                  src={"/images/woman-session.jpg"}
                  alt="Therapy session" 
                  className="w-full h-[60%] "
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Therapist Expertise Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              className="lg:w-1/3 order-2 lg:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                   height={500}
                   width={500}
                   src={"/images/healing1.jpg"}
                  alt="Therapist credentials" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>
            <motion.div 
              className="lg:w-2/3 order-1 lg:order-2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Your Therapist&apos;s Expertise Defines Your Healing Journey
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                The heart of impactful online counselling lies in the skill and empathy of your therapist. At Saarthi Sangha, our online counsellors, mentors, and psychologists are highly qualified, holding advanced degrees in clinical psychology and certifications from reputed institutions. With extensive experience in cognitive behavioral therapy (CBT), mindfulness, and trauma care, they tailor sessions to your unique needs. Our professionals stay updated with the latest therapeutic practices, ensuring you receive compassionate, evidence-based guidance for lasting change.
              </p>
              
              {/* Trust Building Section */}
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Shield className="text-blue-600" /> Why Trust Our Therapists
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                    <Award className="text-indigo-600 mb-2" size={32} />
                    <span className="font-medium">Certified Professionals</span>
                  </div>
                  <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                    <Calendar className="text-indigo-600 mb-2" size={32} />
                    <span className="font-medium">2+ Years Experience</span>
                  </div>
                  <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                    <Brain className="text-indigo-600 mb-2" size={32} />
                    <span className="font-medium">Evidence-Based Methods</span>
                  </div>
                </div>
                <motion.button 
                  className="mt-6 text-indigo-600 font-medium flex items-center gap-1 hover:text-indigo-800 transition-colors"
                  whileHover={{ x: 5 }}
                  onClick={()=>router.push("/find-psychologist")}
                >
                  Meet Our Therapists <ArrowRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

  

    </div>
  );
};

export default SaarthiSanghaPlatform;