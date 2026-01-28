"use client";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BadgePercent } from "lucide-react";
import { useRouter } from "next/navigation";
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};
interface Offer {
  id: string;
  title: string;
  discount: number;
  originalPrice: number;
  discountedPrice: number;
}
export function OfferCard({ offer }: { offer: Offer }) {
  const router = useRouter();
  return (
    <motion.div
      variants={fadeIn}
      whileHover={{ scale: 1.02 }}
      className="relative"
    >
      <Card className="border-primary border-2 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>{offer.title}</CardTitle>
              <CardDescription className="mt-2">
                Special limited-time offer
              </CardDescription>
            </div>
            <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
              <BadgePercent className="h-4 w-4 mr-1" />
              {offer.discount}% OFF
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center">
            <div>
              <span className="line-through text-gray-500 mr-2">
                ₹{offer.originalPrice}
              </span>
              <span className="text-xl font-bold text-primary">
                ₹{offer.discountedPrice}
              </span>
            </div>
            <Button variant="default" onClick={()=>router.push(offer.id)}>Get Offer</Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
