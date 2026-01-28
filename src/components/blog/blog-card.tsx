import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Clock } from "lucide-react";
import { BlogPost } from "@/lib/blog-data";


const BlogCard = ({ post }: { post: BlogPost }) => {
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
    <Link href={post.link ?? "#"} className="group">
        <Card className="h-full overflow-hidden transition-all duration-300 group-hover:shadow-lg dark:group-hover:shadow-gray-800">
          <CardHeader className="p-0">
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <Badge variant="secondary" className="absolute left-4 top-4">
                {post.category}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <CardTitle className="mb-2 line-clamp-2 text-lg font-semibold leading-tight group-hover:text-primary">
              {post.title}
            </CardTitle>
            <CardDescription className="line-clamp-3 text-sm">
              {post.excerpt}
            </CardDescription>
          </CardContent>
          <CardFooter className="flex items-center justify-between p-6 pt-0 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{post.readTime}</span>
            </div>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
};

export default BlogCard;