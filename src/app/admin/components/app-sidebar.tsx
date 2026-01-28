"use client";

import * as React from "react";
import {
  IconDatabase,
  IconSettings,
  IconCalendarEvent,
  IconYoga,
  IconBuilding,
} from "@tabler/icons-react";
import { NavMain } from "./nav-main";
import { NavSecondary } from "./nav-secondary";
import { NavCollapse } from "./nav-collapse";
import { NavUser } from "./nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { useAuthStore } from "@/store/authStore";
import {
  Contact,
  DatabaseZap,
  MailCheckIcon,
  SquareTerminal,
  Users,
  VideoIcon,
} from "lucide-react";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { admin } = useAuthStore();

  const data = {
    user: {
      name: (admin && admin.name) || "",
      email: (admin && admin.email) || "",
      avatar: "/images/logo.jpg",
    },
    navMain: [
      {
        title: "Booked Session",
        url: "/admin/dashboard/sessions",
        icon: IconCalendarEvent,
      },
      {
        title: "Yoga Registration",
        url: "/admin/dashboard/yogo-booking",
        icon: IconYoga,
      },
      {
        title: "Individual Assessment",
        url: "/admin/dashboard/assesment",
        icon: IconDatabase,
      },
    ],
    navClouds: [
      {
        title: "Corporate Reg. & Ass't",
        icon: Contact,
        url: "#",
        isActive: false,
        items: [
          {
           title: "Corporate Onboarding",
            url: "/admin/dashboard/onboarding/corporate",
            icon: IconBuilding,
          },
          {
            title: "Registered Corporates",
            url: "/admin/dashboard/corporate",
            icon: IconBuilding,
          },
          {
            title: "Corporate Assessment",
            url: "/admin/dashboard/assesment/corporate-assesment",
          },
        ],
      },
      {
        title: "Contact Us",
        icon: Contact,
        url: "#",
        isActive: false,
        items: [
          {
            title: "From Contact",
            url: "/admin/dashboard/contacts",
          },
          {
            title: "Join Us ",
            url: "/admin/dashboard/join-us",
          },
          {
            title: "From Organizations",
            url: "/admin/dashboard/organization-contact",
          },
        ],
      },
      {
        title: "Onboarding",
        icon: SquareTerminal,
        url: "#",
        isActive: false,
        items: [
          {
            title: "Psychologists Onboarding",
            url: "/admin/dashboard/onboarding/professionals",
          },
          {
            title: "Admin Onboarding",
            url: "/admin/dashboard/onboarding/admin",
          },
          {
            title: "Corporate Onboarding",
            url: "/admin/dashboard/onboarding/corporate",
          },
        ],
      },
      {
        title: "Users",
        url: "#",
        icon: Users,
        isActive: false,
        items: [
          {
            title: "Psychologist",
            url: "/admin/dashboard/users/psychologist",
          },
          {
            title: "Company Admin",
            url: "/admin/dashboard/users/company-admin",
          },
          {
            title: "Company Employee",
            url: "/admin/dashboard/users/company-user",
          },
          {
            title: "Patient",
            url: "/admin/dashboard/users/patient",
          },
          {
            title: "Super Admin",
            url: "/admin/dashboard/users/admin",
          },
        ],
      },
      {
        title: "Webinars & Events",
        url: "#",
        icon: VideoIcon,
        isActive: false,
        items: [
          {
            title: "Upcoming & Completed",
            url: "/admin/dashboard/webinars",
          },
          {
            title: "Add New Webinar",
            url: "/admin/dashboard/webinars/register",
          },
        ],
      },
      {
        title: "Mail",
        url: "#",
        icon: MailCheckIcon,
        isActive: false,
        items: [
          {
            title: "Send Mail",
            url: "/admin/dashboard/write-mail",
          },
          // {
          //   title: "",
          //   url: "/admin/dashboard/webinars/register",
          // },
        ],
      },
      {
        title: "Social Media Management",
        url: "#",
        icon: DatabaseZap,
        isActive: false,
        items: [
          {
            title: "Create Post",
            url: "/admin/dashboard/social-media/create",
          },
          {
            title: "All Posts",
            url: "/admin/dashboard/social-media",
          },
        ],
      },
    ],
    navSecondary: [
      {
        title: "Settings",
        url: "/admin/settings",
        icon: IconSettings,
      },
    ],
    documents: [
      {
        name: "Webinars & Events",
        url: "/admin/dashboard/webinars",
        icon: IconDatabase,
      },
    ],
  };
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                {/* <IconInnerShadowTop className="!size-5" /> */}
                {/* logo */}
                <Image
                  alt="Logo"
                  height={30}
                  width={35}
                  src="/images/logo.jpg"
                />
                <span className="text-base font-semibold">Sarthi Sangha</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavSecondary items={data.navClouds} /> */}
        <NavCollapse items={data.navClouds} />
        {/* <NavDocuments items={data.documents} /> */}
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
