import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, BarChart3 } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const CorporateSection = () => {
  const router = useRouter();

  return (
    <div>
      {/* Corporate Wellness Program */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-xl overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-1/2 p-8 md:p-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Corporate Wellness Program: Driving Organizational Success
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  Elevate your workplace with our corporate wellness solutions,
                  featuring flexible engagement plans from starter packs to
                  comprehensive annual partnerships. Using evidence-based tools
                  like GAD-7 for anxiety and PHQ-9 for depression, we provide
                  assessments, webinars, 1:1 mentoring, and creative therapies
                  to combat burnout and boost productivity.
                </p>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Key Highlights:
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle
                        className="text-green-600 mt-1 flex-shrink-0"
                        size={18}
                      />
                      <span>
                        Quarterly assessments, group workshops on emotional
                        intelligence, and customizable add-ons for stress
                        management.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Impact:
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <BarChart3
                        className="text-indigo-600 mt-1 flex-shrink-0"
                        size={18}
                      />
                      <span>
                        Up to 41% increased innovation, 30% fewer absences, and
                        higher retention—tailored for Indian corporates.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push("/corporate-wellness#plans")}
                  >
                    Explore Corporate Plans
                  </motion.button>
                  <button
                    onClick={() => router.push("/corporate-wellness#contact")}
                    className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-medium py-3 px-6 rounded-lg transition-colors"
                  >
                    Request Consultation
                  </button>
                </div>

                <p className="mt-6 text-gray-600 italic">
                  Ready to integrate wellness into your institution or
                  organization? Contact us for customized consultations and
                  start fostering a culture of empathy today.
                </p>
              </div>

              <div className="lg:w-1/2 bg-indigo-100 p-8 flex flex-col justify-center items-center">
                <div className="bg-white rounded-xl shadow-lg p-6 max-w-sm w-full">
                  <div className="rounded-lg overflow-hidden mb-4">
                    <Image
                      height={500}
                      width={500}
                      src={"/images/corporate-img.jpg"}
                      alt="Corporate wellness"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Corporate Wellness Plans
                    </h3>
                    <p className="text-2xl font-bold text-indigo-600 mb-4">
                      Plans from ₹13,000
                    </p>
                    <ul className="text-sm text-gray-600 space-y-1 mb-6">
                      <li>Flexible engagement options</li>
                      <li>Quarterly assessments & reports</li>
                      <li>1:1 mentoring sessions</li>
                      <li>Group workshops</li>
                    </ul>
                    <motion.button
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg w-full transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => router.push("/corporate-wellness")}
                    >
                      Learn More
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CorporateSection;
