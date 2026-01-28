"use client";
import { motion } from "framer-motion";
import { blogPosts } from "@/lib/blog-data";
import BlogCard from "@/components/blog/blog-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function BlogPage() {
  return (
    <div className="max-w-full ">
      <Header />
      <div className=" py-5  lg:px-24 sm:px-10 md:px-16">
        <div className="mb-5 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight">Saarthi Sangha Blogs</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Insights, tutorials, and best practices from our team
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="w-full md:w-1/3">
            <Input placeholder="Search articles..." className="w-full" />
          </div>
          <div className="flex w-full gap-4 md:w-auto">
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="development">Mental Health</SelectItem>
                <SelectItem value="design">Anxity</SelectItem>
                <SelectItem value="accessibility">Depression</SelectItem>
                <SelectItem value="productivity">Stress Management</SelectItem>
                <SelectItem value="lifestyle">Lifestyle</SelectItem>  
                <SelectItem value="wellness">Wellness</SelectItem>
                <SelectItem value="nutrition">Nutrition</SelectItem>
                <SelectItem value="fitness">Fitness</SelectItem>
                <SelectItem value="relationships">Relationships</SelectItem>
                <SelectItem value="self-improvement">Self Improvement</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Blog Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </motion.div>

        {/* Pagination */}
        <div className="mt-12 flex justify-center">
          <div className="flex gap-2">
            <Button variant="outline" disabled>
              Previous
            </Button>
            <Button variant="outline">1</Button>
            {/* <Button variant="outline">2</Button>
            <Button variant="outline">3</Button> */}
            <Button variant="outline" disabled>Next</Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
