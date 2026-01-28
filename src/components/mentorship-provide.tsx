"use client";

import { useEffect, useState } from "react";
import { motion} from "framer-motion";
import {  X } from "lucide-react";
import { usePathname } from "next/navigation";

export function MentorshipBy() {
  const [isVisible, setIsVisible] = useState(true);
  const [height, setHeight] = useState(26);
  const path = usePathname();
//   console.log(path)

  useEffect(() => {
    setHeight(path != "/" ? 21 : 26);
  }, [path]);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`bg-primary text-primary-foreground py-1 px-4 rounded-l-2xl text-sm font-medium absolute top-${height} right-0 z-10 flex items-end gap-2`}
    >
      <div className="container mx-auto w-full flex items-end justify-end">
        {/* Left side - Info icon and label */}
        {/* <div className="flex items-center">
          <Info className="h-4 w-4 mr-2" />
          <span className="font-medium">Ongoing Events:</span>
        </div> */}

        {/* Right side - Text content and close button */}
        <div className="flex items-center gap-4">
          <span className="text-sm text-black">Mentorship provided by IIT Patna</span>
          
          {/* Close button */}
          <button
            onClick={handleClose}
            className="hover:bg-red-300 hover:text-red-800 bg-red-200 text-red-700 p-1 rounded-full transition-colors"
            aria-label="Close events strip"
          >
            <X className="h-3 w-3  " />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function MentorshipByMain() {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`bg-primary text-primary-foreground py-1 px-4 rounded-l-2xl text-sm font-medium absolute top-26 right-0 z-10 flex items-end gap-2`}
    >
      <div className="container mx-auto w-full flex items-end justify-end">
        {/* Left side - Info icon and label */}
        {/* <div className="flex items-center">
          <Info className="h-4 w-4 mr-2" />
          <span className="font-medium">Ongoing Events:</span>
        </div> */}

        {/* Right side - Text content and close button */}
        <div className="flex items-center gap-4">
          <span className="text-sm text-black">Mentorship provided by IIT Patna</span>
          
          {/* Close button */}
          <button
            onClick={handleClose}
            className="hover:bg-red-300 hover:text-red-800 bg-red-200 text-red-700 p-1 rounded-full transition-colors"
            aria-label="Close events strip"
          >
            <X className="h-3 w-3  " />
          </button>
        </div>
      </div>
    </motion.div>
  );
}