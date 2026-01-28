"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import { bundles, Bundle } from "@/lib/bundlePack";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, Star, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { MentorshipBy } from "@/components/mentorship-provide";

// Define this locally or export if used elsewhere
interface PlanSession {
  count: number;
  role: string;
}

const SessionPill = ({ session }: { session: PlanSession }) => {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground p-2 bg-muted/50 rounded-md">
      <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/10 text-primary">
        <User size={14} />
      </div>
      <span>
        <strong>{session.count}</strong> {session.role} Sessions
      </span>
    </div>
  );
};

const PlanCard = ({ plan }: { plan: Bundle }) => {
  const router = useRouter();

  const handlePurchase = () => {
    router.push(`/bundles/checkout?plan=${plan.id}`);
  };

  return (
    // <motion.div
    //   initial={{ opacity: 0, y: 40 }}
    //   whileInView={{ opacity: 1, y: 0 }}
    //   viewport={{ once: true }}
    //   transition={{ duration: 0.5, ease: "easeOut" }}
    //   className="relative h-full"
    // >
    //   <Card
    //     className={cn(
    //       "flex flex-col h-full shadow-lg transition-all duration-300 hover:border-primary",
    //       plan.isPopular ? "border-primary border-2" : "border"
    //     )}
    //     onClick={()=> handlePurchase()}
    //   >
    //     {plan.isPopular && (
    //       <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
    //         <Star className="mr-1 h-3 w-3" />
    //         Most Popular
    //       </Badge>
    //     )}

    //     <CardHeader>
    //       <div className="flex items-center gap-3 mb-4">
    //         <div className="p-3 bg-primary/10 rounded-full">
    //           <plan.Icon className="h-6 w-6 text-primary" />
    //         </div>
    //         <CardTitle className="text-2xl">{plan.title}</CardTitle>
    //       </div>
    //       <CardDescription>{plan.tagline}</CardDescription>
    //     </CardHeader>

    //     <CardContent className="flex-grow space-y-6">
    //       <div className="space-y-2">
    //         <p className="font-semibold text-sm">What&apos;s Included:</p>
    //         <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
    //           {plan.includes.map((session, index) => (
    //             <SessionPill
    //               key={index}
    //               session={{
    //                 count: session.sessions,
    //                 role: session.type,
    //               }}
    //             />
    //           ))}
    //         </div>
    //       </div>
    //     </CardContent>

    //     <CardFooter className="flex-col items-start gap-4 mt-auto border-t pt-6">
    //       <div className="flex w-full justify-between items-baseline gap-2">
    //         <span className="text-muted-foreground">Price</span>
    //         <div className="text-right">
    //           <p className="text-3xl font-bold text-primary flex items-center justify-end">
    //             <IndianRupee size={22} />
    //             {plan.discountedPrice}
    //           </p>
    //           <p className="text-sm text-muted-foreground line-through">
    //             ₹{plan.originalPrice}
    //           </p>
    //         </div>
    //       </div>
    //       <Button
    //         size="lg"
    //         className="w-full h-12 text-base"
    //         onClick={handlePurchase}
    //       >
    //         View & Choose This Plan
    //       </Button>
    //     </CardFooter>
    //   </Card>
    // </motion.div>
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative h-full"
    >
      <Card
        className={cn(
          "flex flex-col h-full shadow-lg transition-all duration-300 hover:border-primary pt-0 pb-4 gap-2",
          plan.isPopular ? "border-primary border-2 " : "border"
        )}
        onClick={() => handlePurchase()}
      >
        {plan.isPopular && (
          <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
            <Star className="mr-1 h-3 w-3" />
            Most Popular
          </Badge>
        )}

        {/* Add the image at the top of the card */}
        <div className="relative h-40 w-full overflow-hidden">
          <Image
            src={plan.image ?? ""}
            alt={plan.title}
            fill
            className="object-cover rounded-t-2xl"
          />
        </div>

        <CardHeader className="px-2">
          <div className="flex items-center gap-2 mb-2 py-0">
            <div className="p-2 bg-primary/10 rounded-full">
              <plan.Icon className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">{plan.title}</CardTitle>
          </div>
          <CardDescription>{plan.tagline}</CardDescription>
        </CardHeader>

        <CardContent className="flex-grow space-y-2 px-2">
          <div className="space-y-2">
            <p className="font-semibold text-sm">What&apos;s Included:</p>
            <div className="flex flex-col gap-2">
              {" "}
              {/* Changed to flex-col for vertical layout */}
              {plan.includes.map((session, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <SessionPill
                    session={{
                      count: session.sessions,
                      role: session.type,
                    }}
                  />
                  {/* <div className="text-sm text-muted-foreground">
                    Duration: {session.duration}
                  </div> */}
                  {/* <ul className="list-disc pl-5 text-sm space-y-1">
                    {session.details.map((detail, i) => (
                      <li key={i}>{detail}</li>
                    ))}
                  </ul> */}
                </div>
              ))}
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex-col items-start gap-2 mt-auto border-t pt-0 px-2 [.border-t]:pt-1">
          <div className="flex w-full justify-between items-baseline gap-2">
            <span className="text-muted-foreground">Price</span>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary flex items-center justify-end">
                <IndianRupee size={22} />
                {plan.discountedPrice}
              </p>
              <p className="text-sm text-muted-foreground line-through">
                ₹{plan.originalPrice}
              </p>
            </div>
          </div>
          <Button
            size="lg"
            className="w-full h-12 text-base"
            onClick={handlePurchase}
          >
            View & Choose This Plan
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default function BundlesPage() {
  return (
    <div className="bg-gradient-to-b from-[#AEDFF7] to-[#E0F7FA] dark:bg-black">
      <Header />
      <MentorshipBy/>
      <div className="max-w-screen px-4 md:px-10 lg:px-28 x:px-28 mx-auto py-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="text-sm py-1 px-3 mb-4 bg-white">
            Saarthi Sangha Bundles
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient">
            Mind & Nutrition Plans
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Feed Your Body, Empower Your Mind. Our curated bundles combine
            expert psychological and nutritional support for holistic
            well-being.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 items-stretch">
          {bundles.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
