

"use client";
import { motion } from "framer-motion";
import { Instagram, Youtube, Building, GraduationCap, CalendarCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const SocialQR = () => {
  return (
    <div className="bg-white w-full">
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 lg:px-28 md:px-10 mx-auto px-4"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 max-w-full mx-auto">
          
          {/* Partners Statistics Section */}
          <div className="text-center lg:text-left lg:max-w-[40%]">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Our Impact</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Schools & Colleges */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="flex flex-col items-center lg:items-start"
              >
                <div className="bg-blue-100 p-3 rounded-full mb-3">
                  <GraduationCap className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="text-3xl font-bold text-blue-600 mb-1">3</h4>
                <p className="text-sm text-gray-600">Schools & Colleges</p>
              </motion.div>

              {/* Corporates */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="flex flex-col items-center lg:items-start"
              >
                <div className="bg-purple-100 p-3 rounded-full mb-3">
                  <Building className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="text-3xl font-bold text-purple-600 mb-1">2</h4>
                <p className="text-sm text-gray-600">Corporate Partners</p>
              </motion.div>

              {/* Sessions Completed */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="flex flex-col items-center lg:items-start"
              >
                <div className="bg-green-100 p-3 rounded-full mb-3">
                  <CalendarCheck className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="text-3xl font-bold text-green-600 mb-1">50+</h4>
                <p className="text-sm text-gray-600">Sessions Completed</p>
              </motion.div>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              Join our growing community of educational institutions and corporate partners 
              committed to mental wellness.
            </p>
            <Link href="/contact-us">
              <Button className="bg-[#6EC1E4] hover:bg-[#5aa8c9]">
                Become a Partner
              </Button>
            </Link>
          </div>

          {/* Vertical Divider - Only visible on larger screens */}
          <div className="hidden lg:block h-40 w-px bg-gray-300 mx-4"></div>

          {/* Social Media QR Section */}
          <div className="text-center lg:text-left">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Follow Us</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Scan QR codes to follow our social channels for updates and mental wellness tips
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              {/* YouTube QR */}
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="p-4 flex flex-col items-center gap-3 min-w-[180px]">
                  <div className="bg-white p-2 rounded-lg">
                    <Image
                      src="/images/youtube-qr.png"
                      alt="YouTube QR Code"
                      width={100}
                      height={100}
                      className="w-24 h-24 object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-sm flex items-center justify-center gap-1.5 mb-2">
                      <Youtube className="h-4 w-4 text-red-600" />
                      <span>@SaarthiSangha</span>
                    </h4>
                    <Button asChild variant="link" size="sm" className="h-auto p-0">
                      <a
                        href="https://www.youtube.com/@SaarthiSangha"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted-foreground hover:text-primary"
                      >
                        Subscribe on YouTube →
                      </a>
                    </Button>
                  </div>
                </Card>
              </motion.div>

              {/* Instagram QR */}
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                viewport={{ once: true }}
              >
                <Card className="p-4 flex flex-col items-center gap-3 min-w-[180px]">
                  <div className="bg-white p-2 rounded-lg">
                    <Image
                      src="/images/insta-qr.png"
                      width={100}
                      height={100}
                      alt="Instagram QR Code"
                      className="w-24 h-24 object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-sm flex items-center justify-center gap-1.5 mb-2">
                      <Instagram className="h-4 w-4 text-pink-600" />
                      <span>@saarthisangha</span>
                    </h4>
                    <Button asChild variant="link" size="sm" className="h-auto p-0">
                      <a
                        href="https://www.instagram.com/saarthisangha/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted-foreground hover:text-primary"
                      >
                        Follow on Instagram →
                      </a>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default SocialQR;