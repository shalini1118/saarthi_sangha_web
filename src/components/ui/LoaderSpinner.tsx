"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";

// Reusable spinner component for a clean look
const LoaderSpinner = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8 animate-spin text-primary"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

interface ProcessingModalProps {
  processing: boolean;
  title: string;
  description: string;
}

export const ProcessingModal = ({
  processing,
  title,
  description,
}: ProcessingModalProps) => {
  return (
    // AnimatePresence still handles the mounting/unmounting of the entire dialog
    <AnimatePresence>
      {processing && (
        <Dialog open={processing} modal={true}>
       
          <DialogContent
            onInteractOutside={(e) => e.preventDefault()} // Prevents closing by clicking outside
            className="sm:max-w-[425px] bg-transparent border-none shadow-none" // Make the default dialog box invisible
          >
            <motion.div
              key="processing-modal-content" // A key helps Framer Motion track the element
              className="bg-background p-8 rounded-lg shadow-xl" // We style our own box now
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="flex flex-col items-center justify-center text-center space-y-4">
                <LoaderSpinner />
                <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            </motion.div>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  );
};