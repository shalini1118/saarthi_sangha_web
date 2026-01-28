'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, ImageIcon } from 'lucide-react';
import Image from 'next/image';

// Mock data for events - in a real app, you would import these from your public/events folder
const eventImages = [
  { id: 1, src: '/school/event1.jpg', alt: 'Annual Sports Day 2023' },
  { id: 2, src: '/school/event2.jpg', alt: 'Science Fair Exhibition' },
  { id: 3, src: '/school/event3.jpg', alt: 'Cultural Festival' },
  { id: 4, src: '/school/event4.jpg', alt: 'Graduation Ceremony' },
  { id: 5, src: '/school/event5.jpg', alt: 'Art Competition' },
  { id: 6, src: '/school/event6.jpg', alt: 'Music Concert' },
  { id: 7, src: '/school/event7.jpg', alt: 'Debate Competition' },
  { id: 8, src: '/school/event8.jpg', alt: 'Teachers Day Celebration' },
  { id: 9, src: '/school/event9.jpg', alt: 'Annual Day Function' },
  { id: 10, src: '/school/event10.jpg', alt: 'Field Trip' },
];

const SocialGallery = () => {
  const [expanded, setExpanded] = useState(false);
  const previewImages = eventImages.slice(0, 5);
  const remainingImages = eventImages.slice(5);

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">School & College Events Gallery</h2>
      
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        {/* Preview Images Row */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold">Recent Events</h3>
            <div className="flex items-center text-sm text-gray-500">
              <ImageIcon size={16} className="mr-1" />
              {eventImages.length} photos
            </div>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4">
            {previewImages.map((image) => (
              <motion.div
                key={image.id}
                className="flex-shrink-0 relative group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-40 h-40 relative rounded-lg overflow-hidden border border-gray-200">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 group-hover:bg-opacity-20 transition-opacity duration-200" />
                </div>
                <p className="text-xs mt-2 text-gray-600 line-clamp-1">{image.alt}</p>
              </motion.div>
            ))}
            
            {remainingImages.length > 0 && (
              <motion.button
                onClick={() => setExpanded(!expanded)}
                className="flex-shrink-0 w-40 h-40 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                {expanded ? (
                  <>
                    <ChevronUp size={32} className="text-gray-500 mb-2" />
                    <span className="text-sm font-medium">Show Less</span>
                  </>
                ) : (
                  <>
                    <ChevronDown size={32} className="text-gray-500 mb-2" />
                    <span className="text-sm font-medium">Show {remainingImages.length} More</span>
                  </>
                )}
              </motion.button>
            )}
          </div>
        </div>

        {/* Expanded Gallery */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="p-6 pt-0 border-t border-gray-200">
                <h4 className="text-lg font-medium mb-4">All Event Photos</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {remainingImages.map((image) => (
                    <motion.div
                      key={image.id}
                      className="relative group cursor-pointer"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="aspect-square relative rounded-lg overflow-hidden border border-gray-200">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 group-hover:bg-opacity-20 transition-opacity duration-200" />
                      </div>
                      <p className="text-xs mt-2 text-gray-600 line-clamp-2">{image.alt}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SocialGallery;