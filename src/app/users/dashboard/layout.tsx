"use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useUserAuthStore } from "@/store/userAuthStore";
import { ThemeProvider } from "@/components/ui/theme-provider";

// Layout Components
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "../components/app-sidebar";
import { SiteHeader } from "../components/site-header";
import { SidebarInset } from "@/components/ui/sidebar";
// import { Loader2 } from "lucide-react";

// const LoadingScreen = () => (
//   <div className="flex items-center justify-center h-screen w-screen bg-background">
//     <Loader2 className="h-8 w-8 animate-spin text-primary" />
//   </div>
// );

export default function userLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const router = useRouter();
  // const { user, token } = useUserAuthStore();
  // const [isCheckingAuth, setIsCheckingAuth] = useState(false);

  // useEffect(() => {
  //   if (!token || !user) {
  //     // router.replace('/');
  //   } else {
  //     setIsCheckingAuth(false);
  //   }
  // }, [token, user, router]);

  // if (isCheckingAuth) {
  //   return <LoadingScreen />;
  // }

  // If the authentication check is complete and the user is logged in, render the dashboard layout.
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <AppSidebar variant="inset" />
        <SidebarInset>
          <SiteHeader />
          <main className="flex flex-1 flex-col p-4 sm:p-6">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </ThemeProvider>
  );
}
