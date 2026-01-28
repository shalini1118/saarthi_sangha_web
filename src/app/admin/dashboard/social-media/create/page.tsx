"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Youtube, Loader2, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuthStore } from "@/store/authStore";
export default function AddSocialMedia() {
  const [form, setForm] = useState({
    type: "",
    title: "",
    link: "",
    embed_code: '',
    // thumbnail_url: null,
    published_at: "",
  });

  const [loading, setLoading] = useState(false);
  const {token} = useAuthStore()
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/socialMedia/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Social media post created successfully!");
        setForm({
          type: "",
          title: "",
          link: "",
          embed_code: "",
          // thumbnail_url: "",
          published_at: "",
        });
      } else {
        alert(" Failed: " + data.message);
      }
    } catch (error) {
      console.error(error);
  alert(" Error creating social media post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="p-6 flex justify-center items-center min-h-screen "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Card className="w-full max-w-3xl shadow-lg rounded-2xl">
        <CardHeader className="flex flex-row items-center gap-2">
          <PlusCircle className="h-6 w-6 text-pink-600" />
          <CardTitle className="text-xl font-bold">Add Social Media Post</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Type Select */}
            <div className="space-y-2">
              <Label>Type</Label>
              <Select
                onValueChange={(value) => setForm((prev) => ({ ...prev, type: value }))}
                value={form.type}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="instagram">
                    <div className="flex items-center gap-2">
                      <Instagram className="h-4 w-4 text-pink-600" /> Instagram
                    </div>
                  </SelectItem>
                  <SelectItem value="youtube">
                    <div className="flex items-center gap-2">
                      <Youtube className="h-4 w-4 text-red-600" /> YouTube
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" value={form.title} onChange={handleChange} required />
            </div>

            {/* Link */}
            <div className="space-y-2">
              <Label htmlFor="link">Link</Label>
              <Input id="link" name="link" value={form.link} onChange={handleChange} required />
            </div>

            {/* Embed Code */}
            <div className="space-y-2">
              <Label htmlFor="embed_code">Embed Code</Label>
              <Input
                id="embed_code"
                name="embed_code"
                value={form.embed_code}
                onChange={handleChange}
              />
            </div>

            {/* Thumbnail URL */}
            {/* <div className="space-y-2">
              <Label htmlFor="thumbnail_url">Thumbnail URL</Label>
              <Input
                id="thumbnail_url"
                name="thumbnail_url"
                value={form.thumbnail_url}
                onChange={handleChange}
              />
            </div> */}

            {/* Published At */}
            <div className="space-y-2">
              <Label htmlFor="published_at">Published At</Label>
              <Input
                type="datetime-local"
                id="published_at"
                name="published_at"
                value={form.published_at}
                onChange={handleChange}
              />
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full flex items-center justify-center gap-2" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <PlusCircle className="h-4 w-4" /> Add Post
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
