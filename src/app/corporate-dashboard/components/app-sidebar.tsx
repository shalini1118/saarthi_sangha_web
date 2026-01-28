"use client";

import * as React from "react";
import {
  IconDashboard,
  IconDatabase,
  IconSettings,
  // IconPhoneCalling,
  // IconHeartHandshake,
  // IconBookFilled,
  // IconYoga
 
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
import { useAuthStore} from "@/store/userAuthStore";

export function AppSidebar({ ...props  }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAuthStore();

  const data = {
    user: {
      name: (user&& user?.company_name) || "",
      email: (user && user.email) || "",
      avatar: "/images/logo.jpg",
    },
    navMain: [
      {
        title: "Dashboard",
        url: "/corporate-dashboard/dashboard",
        icon: IconDashboard,
      },
     
      {
        title: "Risk Distribution & Trends",
        url: "/corporate-dashboard/dashboard/risk-distribution-trends",
        icon: IconDashboard,
      },
     
    ],
    navSecondary: [
      {
        title: " Profile Settings",
        url: "/corporate-dashboard/dashboard/setting",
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
    documents: [
      {
        name: "Webinars & Events",
        url: "/corporate-dashboard/dashboard/events",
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
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
