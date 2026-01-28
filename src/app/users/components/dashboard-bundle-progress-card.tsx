"use client";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};
interface Bundle {
      id: string;
      title: string;
      progress: number;
      remainingSessions:   number;
      nextSession: string;
}
export function BundleProgressCard({ bundle }: { bundle: Bundle }) {
  return (
    <motion.div
      variants={fadeIn}
      whileHover={{ y: -5 }}
      className="cursor-pointer"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{bundle.title}</CardTitle>
          <CardDescription>Next session: {bundle.nextSession}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Progress</span>
              <span>{bundle.progress}%</span>
            </div>
            <Progress value={bundle.progress} className="h-2" />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {bundle.remainingSessions} sessions remaining
            </span>
            <Button size="sm">View Details</Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
