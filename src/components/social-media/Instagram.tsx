
"use client";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

const InstagramSection = () => {
  const [instagramPosts, setInstagramPosts] = useState<
    { id: number; link: string }[]
  >([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/socialMedia?type=instagram`
        );
        if (res.data.success) {
          setInstagramPosts(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching Instagram posts:", error);
      }
    };

    fetchPosts();
  }, []);

  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    } else {
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.instagram.com/embed.js";
      document.body.appendChild(script);
    }
  }, [instagramPosts]);

  return (
    <div className="py-10 sm:py-10 bg-white max-w-full   mx-auto px-4 sm:px-6 lg:px-28 xl:px-28 md:px:16 ">
      <section className="">
        <div className="flex items-center gap-2">
          <Instagram className="h-6 w-6 text-pink-600" />
          <h2 className="text-xl font-bold">Instagram Updates</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {instagramPosts.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ y: -4 }}
              className=" hover:shadow-md"
            >
              <div className="w-full max-w-full ">
                <blockquote
                  className="instagram-media w-full"
                  data-instgrm-permalink={post.link}
                  data-instgrm-version="14"
                />
              </div>
            </motion.div>
          ))}
          {instagramPosts.length === 0 && (
            <div className="flex items-center justify-center w-full h-64">
              <p className="text-gray-500">No posts available</p> 
            </div>
          )}
        </div>
      
      
      </section>
    </div>
  );
};

export default InstagramSection;
