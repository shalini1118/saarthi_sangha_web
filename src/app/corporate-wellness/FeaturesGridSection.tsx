import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Brain, 
  Heart, 
  Users, 
  // Shield, 
  TrendingUp, 
  // Target,
  // Zap,
  // BarChart3,
  DollarSign,
  // Building,
  Star,
  // Smile
} from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Enhanced Employee Well-being",
      description: "Our programs promote holistic health through mindfulness training, mental health counseling, and stress management workshops. Employees experience reduced anxiety, improved emotional resilience, and better work-life balance."
    },
    {
      icon: TrendingUp,
      title: "Increased Productivity & Engagement",
      description: "Healthy employees are more focused, motivated, and engaged. By addressing mental fatigue and burnout, our wellness solutions help teams stay energized and perform at their peak."
    },
    {
      icon: Brain,
      title: "Improved Mental Health Outcomes",
      description: "With access to AI-powered tools like Saarthi AI and expert-led therapy sessions, employees receive timely support for depression, anxiety, and workplace stress—leading to healthier minds and happier teams."
    },
    {
      icon: DollarSign,
      title: "Reduced Absenteeism & Healthcare Costs",
      description: "Proactive wellness initiatives help prevent chronic illnesses and reduce the frequency of sick leaves. This translates into lower healthcare expenses and a more stable workforce."
    },
    {
      icon: Users,
      title: "Stronger Workplace Culture",
      description: "Wellness programs foster empathy, inclusivity, and psychological safety. When employees feel cared for, they're more likely to collaborate, innovate, and stay loyal to the organization."
    },
    {
      icon: Star,
      title: "Better Talent Retention & Employer Branding",
      description: "Companies that invest in employee wellness are seen as progressive and people-centric. This enhances employer reputation and helps attract and retain top talent in competitive markets."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Benefits of Corporate Wellness Programs
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            <p className="text-lg text-gray-700 leading-relaxed">
              Implementing a structured corporate wellness program is no longer a luxury—it&apos;s a strategic necessity for organizations that value employee well-being and sustainable growth.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              At Saarthi Sangha, our wellness initiatives are designed to deliver measurable impact across physical, mental, and emotional health domains.
            </p>
          </div>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
            >
              <Card className="border-0 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 h-full bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                      <benefit.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {benefit.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Impact Stats */}
        {/* <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="border-0 shadow-2xl rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="text-center text-white mb-8">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Measurable Impact on Organizational Success
                </h3>
                <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                  Our corporate wellness programs deliver tangible results that drive business growth and employee satisfaction
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { number: "41%", label: "Increase in Innovation", icon: Zap },
                  { number: "30%", label: "Reduction in Absenteeism", icon: BarChart3 },
                  { number: "25%", label: "Lower Healthcare Costs", icon: DollarSign },
                  { number: "95%", label: "Employee Satisfaction", icon: Smile }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center p-4"
                  >
                    <div className="flex justify-center mb-3">
                      <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                        <stat.icon className="h-5 w-5 text-white" />
                      </div>
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                      {stat.number}
                    </div>
                    <div className="text-blue-100 text-sm font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div> */}
      </div>
    </section>
  );
};

export default BenefitsSection;