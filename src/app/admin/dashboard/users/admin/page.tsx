"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { Switch } from "@/components/ui/switch";
import { Loader2, Pencil, Trash2, RefreshCw } from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";
interface Admin {
  profilePic?: string;
  id: string;
  name: string;
  phone: string;
  email:string;
  password: string;
  isActive: boolean;
}

const AdminsList = () => {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [editAdmin, setEditAdmin] = useState<Admin | null>(null);
  const [editForm, setEditForm] = useState({
    id: "",
    name: "",
    phone: "",
    password: "",
    isActive: true,
  });
  const [editLoading, setEditLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAdmins = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/api/admins/get`);
      setAdmins(res.data?.data || []);
    } catch (err) {
      toast.error("Failed to fetch admins");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleEditOpen = (admin: Admin) => {
    setEditAdmin(admin);
    setEditForm({
      id: admin.id,
      name: admin.name,
      phone: admin.phone || "",
      password: "",
      isActive: admin.isActive,
    });
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // const handleEditSwitch = (checked: boolean) => {
  //   setEditForm({ ...editForm, isActive: checked });
  // };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditLoading(true);
    try {
      const payload = {
        id: editForm.id,
        name: editForm.name,
        phone: editForm.phone,
        password: editForm.password ? editForm.password : undefined,
        isActive: editForm.isActive,
      };
      await axios.put(`${API_URL}/api/admins/update`, payload);
      toast.success("Admin updated successfully");
      setEditAdmin(null);
      setEditForm({
        id: "",
        name: "",
        phone: "",
        password: "",
        isActive: true,
      });
      fetchAdmins();
    } catch (err) {
      toast.error("Failed to update admin");
      console.log(err);
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this admin?")) return;
    setDeleteLoading(id);
    try {
      await axios.delete(`${API_URL}/api/admins/${id}`);
      toast.success("Admin deleted successfully");
      fetchAdmins();
    } catch (err) {
      toast.error("Failed to delete admin");
      console.log(err);
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAdmins();
    setRefreshing(false);
  };

  return (
    <div className="py-10 bg-background min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="shadow-2xl rounded-3xl p-8 backdrop-blur-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold tracking-tight text-primary dark:text-primary">
            Admins List
          </h2>
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2"
          >
            {refreshing ? (
              <Loader2 className="animate-spin w-4 h-4" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
            Refresh
          </Button>
        </div>
        <div className="overflow-x-auto">
          <Table className="bg-white dark:bg-zinc-950">
            <TableHeader>
              <TableRow>
                <TableHead className="bg-muted dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
                  Name
                </TableHead>
                <TableHead className="bg-muted dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
                  Email
                </TableHead>
                <TableHead className="bg-muted dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
                  Phone
                </TableHead>
                <TableHead className="bg-muted dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
                  Status
                </TableHead>
                <TableHead className="bg-muted dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8">
                    <Loader2 className="animate-spin mx-auto w-6 h-6 text-primary" />
                  </TableCell>
                </TableRow>
              ) : admins.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No admins found.
                  </TableCell>
                </TableRow>
              ) : (
                admins.map((admin) => (
                  <TableRow
                    key={admin.id}
                    className="bg-white dark:bg-zinc-950"
                  >
                    <TableCell className="font-medium text-zinc-900 dark:text-zinc-100">
                      {admin.name}
                    </TableCell>
                    <TableCell className="text-zinc-900 dark:text-zinc-100">
                      {admin.email || "-"}
                    </TableCell>
                    <TableCell className="text-zinc-900 dark:text-zinc-100">
                      {admin.phone || "-"}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          admin.isActive
                            ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                            : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                        }`}
                      >
                        {admin.isActive ? "Active" : "Inactive"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleEditOpen(admin)}
                          aria-label="Edit"
                          className="text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDelete(admin.id)}
                          aria-label="Delete"
                          disabled={deleteLoading === admin.id}
                          className="text-destructive hover:bg-red-100 dark:hover:bg-red-900"
                        >
                          {deleteLoading === admin.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </motion.div>

      {/* Edit Admin Dialog */}
      <Dialog open={!!editAdmin} onOpenChange={() => setEditAdmin(null)}>
        <DialogContent className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
          <DialogHeader>
            <DialogTitle className="text-zinc-900 dark:text-zinc-100">
              Edit Admin
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div>
              <label
                className="block text-sm font-medium mb-1 text-zinc-800 dark:text-zinc-100"
                htmlFor="edit-name"
              >
                Name
              </label>
              <Input
                id="edit-name"
                name="name"
                value={editForm.name}
                onChange={handleEditChange}
                required
                placeholder="Full name"
                className="bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label
                className="block text-sm font-medium mb-1 text-zinc-800 dark:text-zinc-100"
                htmlFor="edit-phone"
              >
                Phone
              </label>
              <Input
                id="edit-phone"
                name="phone"
                value={editForm.phone}
                onChange={handleEditChange}
                placeholder="Phone number"
                className="bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label
                className="block text-sm font-medium mb-1 text-zinc-800 dark:text-zinc-100"
                htmlFor="edit-password"
              >
                Password
              </label>
              <Input
                id="edit-password"
                name="password"
                type="password"
                value={editForm.password}
                onChange={handleEditChange}
                placeholder="Leave blank to keep unchanged"
                autoComplete="new-password"
                className="bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div className="flex items-center gap-2">
              {/* <Switch
                id="edit-active"
                checked={editForm.isActive}
                onCheckedChange={handleEditSwitch}
              /> */}
              <label
                htmlFor="edit-active"
                className="text-sm text-zinc-800 dark:text-zinc-100"
              >
                Active
              </label>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditAdmin(null)}
                disabled={editLoading}
                className="bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={editLoading}
                className="bg-primary text-white dark:bg-primary dark:text-white"
              >
                {editLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Toaster />
    </div>
  );
};

export default AdminsList;
