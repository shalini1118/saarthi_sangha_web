"use client";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export function FloatingPhoneButton() {
  const pathname = usePathname();
  // Don't show button on any route that includes "/admin"
  if (
    pathname.includes("/admin") ||
    pathname.includes("/depression") ||
    pathname.includes("/well-being") ||
    pathname.includes("/anxiety")||
    pathname.includes("/corporate-assesment")||
    pathname.includes("/corporate-dashboard")
  )
    return null;
  return (
    <div className="fixed bottom-6 right-6 z-10 flex items-end gap-2">
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="flex items-center"
      >
        {/* Text strip - always visible */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-primary text-white rounded-l-lg px-3 py-2 shadow-lg"
        >
          <div className="whitespace-nowrap text-sm font-medium">
            Book a session:
            <a
              href="tel:+918448990696"
              className="ml-1 font-bold hover:underline"
            >
              +91 84489 90696
            </a>
          </div>
        </motion.div>

        {/* Phone button */}
        <motion.a
          href="tel:+918448990696"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center h-14 w-14 rounded-full bg-primary text-white shadow-lg cursor-pointer"
        >
          <Phone className="h-6 w-6" />
        </motion.a>
      </motion.div>
    </div>
  );
}
