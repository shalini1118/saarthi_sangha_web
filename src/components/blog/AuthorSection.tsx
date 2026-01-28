import { motion } from 'framer-motion';
import Image from 'next/image';
import { Twitter, LinkedinIcon,FacebookIcon, LinkIcon } from 'lucide-react';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';

interface Author {
  name: string;
  role: string;
  socialHandle: string;
  socialLink: string;
  avatar: string;
}

interface AuthorSectionProps {
  author: Author;
}

const AuthorSection = ({ author }: AuthorSectionProps) => {
  const router = useRouter();
  const shareOnSocial = (platform: string) => {
    // Ensure this runs only on client-side
    if (typeof window !== 'undefined') {
      const url = encodeURIComponent(window.location.href);
      const title = encodeURIComponent("Check out this amazing article!");
      
      switch(platform) {
        case 'twitter':
          window.open(`https://twitter.com/intent/tweet?url=${url}&text=${title}`, '_blank');
          break;
        case 'linkedin':
          window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
          break;
        case 'facebook':
          window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
          break;
        default:
          navigator.clipboard.writeText(window.location.href);
          alert('Link copied to clipboard!');
      }
    }
  };

  return (
    <motion.section 
      className="mt-12 py-8 border-t border-gray-200"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] }
        }
      }}
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Author Info */}
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 rounded-full overflow-hidden">
            <Image
              src={author.avatar}
              alt={author.name}
              fill
              className=""
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <h3 className="font-medium text-lg">{author.name}</h3>
            <p className="text-gray-600">{author.role}</p>
            <Button
            type='button'
              
              onClick={()=>router.push(author.socialHandle)}
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline text-sm  bg-white hover:bg-blue-50 transition-colors mt-2"
            >
             View Profile 
            </Button>
          </div>
        </div>

        {/* Social Sharing */}
        <div className="flex items-center gap-2">
          <span className="text-gray-600 mr-2">Share:</span>
          <button 
            onClick={() => shareOnSocial('twitter')}
            className="p-2 rounded-full hover:bg-blue-50 text-blue-400 hover:text-blue-500 transition-colors"
            aria-label="Share on Twitter"
          >
            <Twitter size={18} />
          </button>
          <button 
            onClick={() => shareOnSocial('linkedin')}
            className="p-2 rounded-full hover:bg-blue-50 text-blue-600 hover:text-blue-700 transition-colors"
            aria-label="Share on LinkedIn"
          >
            <LinkedinIcon size={18} />
          </button>
          <button 
            onClick={() => shareOnSocial('facebook')}
            className="p-2 rounded-full hover:bg-blue-50 text-blue-600 hover:text-blue-700 transition-colors"
            aria-label="Share on Facebook"
          >
            <FacebookIcon size={18} />
          </button>
          <button 
            onClick={() => shareOnSocial('copy')}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600 hover:text-gray-700 transition-colors"
            aria-label="Copy link"
          >
            <LinkIcon size={18} />
          </button>
        </div>
      </div>
    </motion.section>
  );
};

export default AuthorSection;