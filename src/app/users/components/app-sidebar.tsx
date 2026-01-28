"use client";

import * as React from "react";
import {
  IconDashboard,
  IconDatabase,
  IconSettings,
  IconPhoneCalling,
  IconHeartHandshake,
  IconBookFilled,
  IconYoga,
  IconBrandOffice,
} from "@tabler/icons-react";
import { NavDocuments } from "./nav-documents";
import { NavMain } from "./nav-main";
import { NavSecondary } from "./nav-secondary";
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
import { useAuthStore } from "@/store/userAuthStore";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAuthStore();
  const documents = [
    {
      name: "Webinars & Events",
      url: "/users/dashboard/events",
      icon: IconDatabase,
    },
    {
      name: "Take Self Assessments",
      url: "/users/dashboard/take-assesment",
      icon: IconBookFilled,
    },
    {
      name: "Yoga & Meditation Class",
      url: "/users/dashboard/yoga-class",
      icon: IconYoga,
    },
  ];

  const computedDocuments = React.useMemo(() => {
    if (user?.isEmployee) {
      return [
        ...documents,
        {
          name: "Company /School Assessments",
          url: `/users/dashboard/corporate-assessment/${user?.user_id}`,
          icon: IconBrandOffice,
        },
      ];
    }
    return documents;
  }, [user?.isEmployee, user?.user_id]);

  const data = {
    user: {
      name: (user && user.email) || "",
      email: (user && user.email) || "",
      avatar: "/avatars/shadcn.jpg",
    },
    navMain: [
      {
        title: "Dashboard",
        url: "/users/dashboard",
        icon: IconDashboard,
      },
      {
        title: "Your Sessions",
        url: "/users/dashboard/sessions",
        icon: IconHeartHandshake,
      },
      {
        title: "Your Bundles",
        url: "/users/dashboard/bundle",
        icon: IconPhoneCalling,
      },
    ],
    navSecondary: [
      {
        title: " Profile Settings",
        url: "/users/dashboard/setting",
        icon: IconSettings,
      },
      // {
      //   title: "Get Help",
      //   url: "#",
      //   icon: IconHelp,
      // },
      // {
      //   title: "Search",
      //   url: "#",
      //   icon: IconSearch,
      // },
    ],
    documents: computedDocuments,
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
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
