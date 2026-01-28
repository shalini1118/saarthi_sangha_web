// src/components/legal/TableOfcontents.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Section {
  id: string;
  title: string;
}

interface TableOfContentsProps {
  sections: Section[];
}

export const TableOfContents = ({ sections }: TableOfContentsProps) => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = '';
      sections.forEach(section => {
        const element = document.getElementById(section.id);
        // Check if the element's top is above the vertical midpoint of the screen
        if (element && element.getBoundingClientRect().top < window.innerHeight / 2) {
          currentSection = section.id;
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Set initial active section on load

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return (
    <nav className="sticky top-24">
      <h3 className="font-semibold mb-4 text-foreground">On this page</h3>
      <ul className="space-y-2">
        {sections.map((section, index) => (
          <motion.li
            key={section.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Link
              href={`#${section.id}`}
              className={`block text-sm transition-colors hover:text-primary ${
                activeSection === section.id
                  ? 'text-primary font-bold'
                  : 'text-muted-foreground'
              }`}
            >
              {section.title}
            </Link>
          </motion.li>
        ))}
      </ul>
    </nav>
  );
};