"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Instagram,
  Youtube,
  Trash2,
  Filter,
  ExternalLink,
  
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useAuthStore } from "@/store/authStore";
import Image from "next/image";

export default function SocialMediaPostsTable() {
  interface SocialMediaPost {
    id: number;
    type: "instagram" | "youtube";
    title: string;
    thumbnail_url?: string;
    link: string;
    published_at: string;
  }

  const [posts, setPosts] = useState<SocialMediaPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterType, setFilterType] = useState("youtube");
  const { token } = useAuthStore();
  const fetchPosts = async (type = "") => {
    setLoading(true);
    try {
      const url = type
        ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/socialMedia?type=${type}`
        : `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/socialMedia`;
      const res = await fetch(url);
      const data = await res.json();

      if (res.ok) {
        setPosts(data.data || []);
      } else {
        console.error("Failed to fetch posts");
      }
    } catch (error) {
      console.error("Error fetching posts", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/socialMedia/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await res.json();

      if (res.ok) {
        fetchPosts(filterType);
      } else {
        console.error("Failed to delete post: " + data.message);
      }
    } catch (error) {
      console.error("Error deleting post", error);
    }
  };

  useEffect(() => {
    fetchPosts(filterType);
  }, [filterType]);

  return (
    <motion.div
      className="p-6 min-h-screen bg-gradient-to-br"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r rounded-t-lg">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <Filter className="h-6 w-6" />
              <div>
                <CardTitle className="text-2xl">Social Media Posts</CardTitle>
                <CardDescription className="">
                  Manage your social media content
                </CardDescription>
              </div>
            </div>

            <Select
              onValueChange={(val) => setFilterType(val)}
              value={filterType}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by platform" />
              </SelectTrigger>
              <SelectContent>
                {/* <SelectItem value="">All Platforms</SelectItem> */}
                <SelectItem value="instagram">
                  <div className="flex items-center gap-2">
                    <Instagram className="h-4 w-4 text-pink-500" />
                    <span>Instagram</span>
                  </div>
                </SelectItem>
                <SelectItem value="youtube">
                  <div className="flex items-center gap-2">
                    <Youtube className="h-4 w-4 text-red-500" />
                    <span>YouTube</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <motion.div
              className="flex flex-col items-center justify-center p-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Filter className="h-16 w-16 mb-4" />
              <h3 className="text-lg font-medium">No posts found</h3>
              <p className="text-sm mt-1">
                {filterType
                  ? `Try changing your filter settings`
                  : `Get started by adding your first post`}
              </p>
            </motion.div>
          ) : (
            <div className="rounded-b-lg overflow-hidden">
              <Table>
                <TableHeader className="">
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>Platform</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Thumbnail</TableHead>
                    <TableHead>Link</TableHead>
                    <TableHead>Published</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence>
                    {posts.map((post, index) => (
                      <motion.tr
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                        className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                      >
                        <TableCell className="font-medium">
                          {index + 1}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`flex items-center w-fit gap-1 ${
                              post.type === "instagram"
                                ? "border-pink-200 text-pink-700"
                                : "border-red-200 text-red-700"
                            }`}
                          >
                            {post.type === "instagram" ? (
                              <>
                                <Instagram className="h-3.5 w-3.5" />
                                <span>Instagram</span>
                              </>
                            ) : (
                              <>
                                <Youtube className="h-3.5 w-3.5" />
                                <span>YouTube</span>
                              </>
                            )}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium max-w-xs truncate">
                          {post.title}
                        </TableCell>
                        <TableCell>
                          {post.thumbnail_url ? (
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              className="overflow-hidden rounded-md"
                            >
                              <Image
                                src={post.thumbnail_url}
                                alt="thumbnail"
                                width={80}
                                height={80}
                                className="h-12 w-20 object-cover rounded-md border"
                              />
                            </motion.div>
                          ) : (
                            <div className="h-12 w-20 bg-slate-100 rounded-md flex items-center justify-center">
                              <span className="text-xs text-slate-400">
                                No image
                              </span>
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            asChild
                            className=""
                          >
                            <a
                              href={post.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>View</span>
                            </a>
                          </Button>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="text-sm font-medium">
                              {new Date(post.published_at).toLocaleDateString()}
                            </span>
                            <span className="text-xs text-slate-500">
                              {new Date(post.published_at).toLocaleTimeString()}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Are you sure?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action cannot be undone. This will
                                  permanently delete the post from our servers.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(post.id)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
