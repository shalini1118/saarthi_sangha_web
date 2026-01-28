import Link from "next/link";
import {
  Twitter,
  Linkedin,
  Instagram,
  // FacebookIcon,
  Facebook,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [count, setCount] = useState(0);
  useEffect(() => {
    async function fetchCount() {
      // Check if count exists in sessionStorage
      const storedCount = sessionStorage.getItem("count");
      if (storedCount) {
        setCount(JSON.parse(storedCount).count);
        return;
      }

      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/common/getVisitCount`
        );
        if (res.status === 200) {
          setCount(res.data.count);
          sessionStorage.setItem(
            "count",
            JSON.stringify({
              isCountFetched: true,
              count: res.data.count,
            })
          );
        }
      } catch (error) {
        console.log(error);
      }
    }
    fetchCount();
  }, []);
  return (
    // We'll use a very light, almost white, background for the main footer area.
    // Cloud Shadow (#E0F7FA) is a great choice here for a subtle tint.
    <footer className="bg-[#E0F7FA] w-full">
      <div className=" mx-auto grid grid-cols-1 gap-8 px-8 py-10 md:grid-cols-4">
        {/* Column 1: Brand & Mission */}
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <Image
              src={"/images/logo.jpg"}
              alt="Saarthi Sangha Logo"
              width={50}
              height={50}
              className="rounded-lg"
            />
            <span className="text-xl font-bold text-foreground">
              Saarthi Sangha
            </span>
          </Link>
          <p className="text-[#666666] text-sm">
            Guiding the Chariot of Hope – Through Mentorship, Counseling & AI.
          </p>
          <div className="flex justify-center md:justify-start space-x-4 mt-6">
            <Link
              href="https://www.facebook.com/share/1PW8HShThy/"
              target="_blank"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
            <Link
              href="https://www.instagram.com/saarthisangha?igsh=enFocXFnczYyaDN0"
              target="_blank"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
            <Link href="#" aria-label="LinkedIn">
              <Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
          </div>
          <p className="text-sm text-[#666666] mt-4">
            {" "}
            <a
              className="text-blue-600 hover:text-blue-700"
              href="mailto:contact@saarthisangha.com"
            >
              contact@saarthisangha.com
            </a>
          </p>
          <p className="text-sm text-[#666666] mt-2">
            <a
              href="tel:+918448990696"
              className="text-blue-600 hover:text-blue-700"
            >
              +91 84489 90696
            </a>
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          {/* Use Tree Trunk Brown for headings to ground them */}
          <h3 className="font-semibold mb-4 text-[#8C6E58]">Explore</h3>
          <ul className="space-y-2">
            {/* Subtext color for links, with a darker hover state */}
            <li>
              <Link
                href="#about"
                className="text-[#666666] hover:text-[#333333] hover:underline"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/online-class"
                className="text-[#666666] hover:text-[#333333] hover:underline"
              >
                Yoga  & Meditation
              </Link>
            </li>
            <li>
              <Link
                href="#services"
                className="text-[#666666] hover:text-[#333333] hover:underline"
              >
                Our Services
              </Link>
            </li>
            <li>
              <Link
                href="/#stories"
                className="text-[#666666] hover:text-[#333333] hover:underline"
              >
                Victory Stories
              </Link>
            </li>
            <li>
              <Link
                href="/school-college"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
               Schools/ Colleges
              </Link>
            </li>
            <li>
              <Link
                href="/corporate-wellness"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Enterprise
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Get Involved */}
        <div>
          <h3 className="font-semibold mb-4 text-foreground">Legal</h3>
          <ul className="space-y-3">
            <li>
              <Link
                href="/privacy-policy"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-and-conditions"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link
                href="/cancellation-and-refund"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Cancellation & Refund
              </Link>
            </li>
            {/* <li>
              <Link
                href="/service-delivery-policy"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Shipping & Delivery
              </Link>
            </li> */}
          </ul>
        </div>

        {/* Column 4: Socials & Contact */}
        <div>
          <h3 className="font-semibold mb-4 text-foreground">Links</h3>
          <ul className="space-y-3">
            <li>
              <Link
                href="/blogs"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Blogs
              </Link>
            </li>
            <li>
              <Link
                href="/events"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Events & Webinars
              </Link>
            </li>
            <li>
              <Link
                href="/media-gallery"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Media Gallery
              </Link>
            </li>

            <li>
              <Link
                href="/contact-us"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
          <hr className="bg-purple-600 mt-2" />
          <h2 className=" mt-2 text-muted-foreground">
            {" "}
            Total Visitors: {count}
          </h2>
        </div>
      </div>

      {/* Sub-footer with a slightly different background for separation */}
      <div className="bg-[#D2F8C3] py-4">
        <p className="text-center text-sm text-[#333333]">
          © {currentYear} Saarthi Sangha. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
