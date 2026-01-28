
"use client";

import * as React from "react";
import Link from "next/link";
import {
  Menu,
  ChevronDown,
  Calendar,
  Users,
  BookOpen,
  Share2,
  Building,
  GraduationCap,
  Heart,
  FileText,
  // Book,
  School,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";

const components: {
  title: string;
  href: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    title: "Webinars & Events",
    href: "/events",
    description: "Live and recorded sessions for mental wellness",
    icon: <Calendar className="h-4 w-4" />,
  },
  {
    title: "Social Media",
    href: "/media-gallery",
    description: "Connect with our community online",
    icon: <Share2 className="h-4 w-4" />,
  },
  {
    title: "Blogs & Articles",
    href: "/blogs",
    description: "Insights and resources for mental health",
    icon: <FileText className="h-4 w-4" />,
  },

];

const healthPlanItems: {
  title: string;
  href: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    title: "Mind & Nutrition Bundles",
    href: "/bundles",
    description: "Comprehensive mental wellness packages tailored for you",
    icon: <Heart className="h-4 w-4" />,
  },
  {
    title: "Yoga & Meditation",
    href: "/online-class",
    description: "Mindful practices for mental and physical wellness",
    icon: <BookOpen className="h-4 w-4" />,
  },
  {
    title: "School Collaboration's",
    href: "/school-college#plans",
    description: "Supporting student mental health and well-being",
    icon: <School className="h-4 w-4" />,
  },
  {
    title: "Corporate Collaboration's",
    href: "/corporate-wellness#plans",
    description: "Enhancing workplace mental wellness and productivity",
    icon: <Building className="h-4 w-4" />,
  },
];
const Enterprise: {
  title: string;
  href: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    title: "Engagement Plans",
    href: "/corporate-wellness/#plans",
    description: "Corporate Wellness Engagement Plans",
    icon: <Heart className="h-4 w-4" />,
  },
  {
    title: "Our Methodology",
    href: "/our-methods",
    description: "Evidence-Based Assessments That Drive Real Change",
    icon: <BookOpen className="h-4 w-4" />,
  },
];

export function Header() {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 ps-2">
          <Image
            src={"/images/logo.jpg"}
            alt="Saarthi Sangha Logo"
            width={80}
            height={60}
            className="h-15 w-20 rounded-xl"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          <NavigationMenu>
            <NavigationMenuList>
              {/* Home */}
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              {/* Health Plan */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="flex items-center gap-1">
                  Products
                  <ChevronDown className="h-4 w-4 transition-transform duration-200" />
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                    {healthPlanItems.map((item) => (
                      <ListItem
                        key={item.title}
                        href={item.href}
                        title={item.title}
                        icon={item.icon}
                      >
                        {item.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Psychologists */}
              <NavigationMenuItem>
                <Link href="/find-psychologist" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Psychologists
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              {/* Resources */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="flex items-center gap-1">
                  Resources
                  <ChevronDown className="h-4 w-4 transition-transform duration-200" />
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-2 md:w-[500px] md:grid-cols-2">
                    {components.map((component) => (
                      <ListItem
                        key={component.title}
                        href={component.href}
                        title={component.title}
                        icon={component.icon}
                      >
                        {component.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              {/* Health Plan */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="flex items-center gap-1">
                  Enterprise
                  <ChevronDown className="h-4 w-4 transition-transform duration-200" />
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                    {Enterprise.map((item) => (
                      <ListItem
                        key={item.title}
                        href={item.href}
                        title={item.title}
                        icon={item.icon}
                      >
                        {item.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Schools/Colleges */}
              <NavigationMenuItem>
                <Link href="/school-college" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      Schools/Colleges
                    </div>
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              {/* Our Story */}
              <NavigationMenuItem>
                <Link href="/our-story" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Our Story
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              {/* Contact Us */}
              <NavigationMenuItem>
                <Link href="/contact-us" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Contact Us
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Desktop CTA & Mobile Menu */}
        <div className="flex justify-end items-center gap-4">
          <div className="flex justify-end">
            <Button
              onClick={() => router.push("/find-psychologist")}
              className="hidden sm:inline-flex bg-[#6EC1E4] hover:bg-[#5aa8c9] me-2"
            >
              Book a Session
            </Button>
            <Button
              onClick={() => router.push("/auth/users")}
              className="hidden sm:inline-flex bg-[#6EC1E4] hover:bg-[#5aa8c9] me-2"
            >
              Login
            </Button>
          </div>

          {/* Mobile Menu Trigger */}

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] sm:w-[400px] overflow-y-auto"
            >
              <div className="grid gap-6 p-6">
                <Link href="/" className="flex items-center gap-2 mb-4">
                  <Image
                    src={"/images/logo.jpg"}
                    alt="Saarthi Sangha Logo"
                    width={80}
                    height={60}
                    className="h-15 w-20 rounded-xl"
                  />
                  <span className="font-bold">Saarthi Sangha</span>
                </Link>

                <nav className="grid gap-4">
                  <Link
                    href="/"
                    className="text-lg font-medium text-[#666666] hover:text-[#333333]"
                  >
                    Home
                  </Link>

                  {/* Products Mobile - Collapsible */}
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full text-lg font-medium text-[#333333]">
                      Products
                      <ChevronDown className="h-4 w-4 transition-transform duration-200" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="grid gap-2 pl-4 mt-2">
                      <Link
                        href="/bundles"
                        className="text-[#666666] hover:text-[#333333] flex items-center gap-2 py-1"
                      >
                        <Heart className="h-4 w-4" />
                        Bundle Plans
                      </Link>
                      <Link
                        href="/online-class"
                        className="text-[#666666] hover:text-[#333333] flex items-center gap-2 py-1"
                      >
                        <BookOpen className="h-4 w-4" />
                        Yoga & Meditation
                      </Link>
                      <Link
                        href="/school-college#plans"
                        className="text-[#666666] hover:text-[#333333] flex items-center gap-2 py-1"
                      >
                        School Collaborations
                      </Link>
                      <Link
                        href="/corporate-wellness#plans"
                        className="text-[#666666] hover:text-[#333333] flex items-center gap-2 py-1"
                      >
                        Corporate Collaborations
                      </Link>
                    </CollapsibleContent>
                  </Collapsible>

                  <Link
                    href="/find-psychologist"
                    className="text-lg font-medium text-[#666666] hover:text-[#333333] flex items-center gap-2"
                  >
                    <Users className="h-4 w-4" />
                    Psychologists
                  </Link>

                  {/* Resources Mobile - Collapsible */}
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full text-lg font-medium text-[#333333]">
                      Resources
                      <ChevronDown className="h-4 w-4 transition-transform duration-200" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="grid gap-2 pl-4 mt-2">
                      <Link
                        href="/events"
                        className="text-[#666666] hover:text-[#333333] flex items-center gap-2 py-1"
                      >
                        <Calendar className="h-4 w-4" />
                        Webinars & Events
                      </Link>
                      <Link
                        href="/media-gallery"
                        className="text-[#666666] hover:text-[#333333] flex items-center gap-2 py-1"
                      >
                        <Share2 className="h-4 w-4" />
                        Social Media
                      </Link>
                      <Link
                        href="/blogs"
                        className="text-[#666666] hover:text-[#333333] flex items-center gap-2 py-1"
                      >
                        <FileText className="h-4 w-4" />
                        Blogs
                      </Link>
                    </CollapsibleContent>
                  </Collapsible>

                  {/* Enterprise Mobile - Collapsible */}
                  <Collapsible>
                    <CollapsibleTrigger className="flex items-center justify-between w-full text-lg font-medium text-[#333333]">
                      Enterprise
                      <ChevronDown className="h-4 w-4 transition-transform duration-200" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="grid gap-2 pl-4 mt-2">
                      <Link
                        href="/corporate-wellness#plans"
                        className="text-[#666666] hover:text-[#333333] flex items-center gap-2 py-1"
                      >
                        <Heart className="h-4 w-4" />
                        Engagement Plans
                      </Link>
                      <Link
                        href="/our-methods"
                        className="text-[#666666] hover:text-[#333333] flex items-center gap-2 py-1"
                      >
                        <BookOpen className="h-4 w-4" />
                        Our Methodology
                      </Link>
                    </CollapsibleContent>
                  </Collapsible>

                  <Link
                    href="/school-college"
                    className="text-lg font-medium text-[#666666] hover:text-[#333333] flex items-center gap-2"
                  >
                    <GraduationCap className="h-4 w-4" />
                    Schools/Colleges
                  </Link>
                  <Link
                    href="/our-story"
                    className="text-lg font-medium text-[#666666] hover:text-[#333333]"
                  >
                    Our Story
                  </Link>
                  <Link
                    href="/contact-us"
                    className="text-lg font-medium text-[#666666] hover:text-[#333333]"
                  >
                    Contact Us
                  </Link>
                </nav>

                <Button
                  onClick={() => router.push("/find-psychologist")}
                  className="w-full mt-4 bg-[#6EC1E4] hover:bg-[#5aa8c9]"
                >
                  Book a Session
                </Button>
                <Button
                  onClick={() => router.push("/auth/users")}
                  className="bg-[#6EC1E4] hover:bg-[#5aa8c9]"
                >
                  Login
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & {
    href: string;
    icon?: React.ReactNode;
  }
>(({ className, title, children, href, icon, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={cn(
            "block select-none space-y-1 rounded-md p-2 px-2 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none flex items-center gap-2">
            {icon}
            {title}
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
