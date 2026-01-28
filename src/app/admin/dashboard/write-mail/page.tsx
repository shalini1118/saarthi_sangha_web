'use client';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Paperclip, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/authStore';

type EmailFormValues = {
  to: string;
  cc: string;
  bcc: string;
  subject: string;
  content: string;
  attachment: FileList | null;
};

interface EmailFormProps {
  defaultRecipient?: string;
  onClose?: () => void;
}

export default function EmailForm({ defaultRecipient, onClose }: EmailFormProps) {
   const {token} = useAuthStore();
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<EmailFormValues>({
    defaultValues: {
      to: defaultRecipient || '',
      cc: 'navneetsingh80@gmail.com,Shalinisingh@tecraki.io',
      bcc: '',
      subject: '',
      content: '',
      attachment: null,
    },
  });

  const [files, setFiles] = React.useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: EmailFormValues) => {
    try {
      const formData = new FormData();
      
      // Add form fields according to API requirements
      formData.append('to', data.to);
      formData.append('cc', data.cc);
      formData.append('subject', data.subject);
      formData.append('content', data.content);
      
      // Add bcc if provided
      if (data.bcc) {
        formData.append('bcc', data.bcc);
      }
      
      // Add files - note: API expects 'attachment' field name
      files.forEach((file) => {
        formData.append('attachment', file);
      });

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/common/sendEmail`, {
        method: 'POST',
        body: formData,
        // Add authorization header if needed
        headers: {
          'Authorization': `Bearer ${token}`, // Replace with actual token
        },
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

      const result = await response.json();
      
      if (result.status) {
        toast.success('Email sent successfully');
        reset();
        setFiles([]);
        if (onClose) onClose();
      } else {
        throw new Error(result.message || 'Failed to send email');
      }
    } catch (error) {
      toast.error('Failed to send email');
      console.error('Error sending email:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="rounded-lg shadow-lg p-6 w-5xl max-w-7xl mx-auto"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Send Email</h2>
        {onClose && (
          <button onClick={onClose} className="">
            <X size={20} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <Label htmlFor="to">To (Recipients) *</Label>
          <Input
            id="to"
            placeholder="recipient@example.com"
            {...register('to', { required: 'Recipient is required' })}
          />
        </div>

        <div>
          <Label htmlFor="cc">CC</Label>
          <Input
            id="cc"
            placeholder="cc@example.com"
            {...register('cc')}
          />
        </div>

        {/* <div>
          <Label htmlFor="bcc">BCC</Label>
          <Input
            id="bcc"
            placeholder="bcc@example.com"
            {...register('bcc')}
          />
        </div> */}

        <div>
          <Label htmlFor="subject">Subject *</Label>
          <Input
            id="subject"
            placeholder="Email subject"
            {...register('subject', { required: 'Subject is required' })}
          />
        </div>

        <div>
          <Label htmlFor="content">Message *</Label>
          <Textarea
            id="content"
            placeholder="Write your email content here..."
            rows={6}
            {...register('content', { required: 'Message is required' })}
            className="min-h-[150px]"
          />
        </div>

        <div>
          <Label>Attachments</Label>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <label className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer">
                <Paperclip className="h-4 w-4 mr-2" />
                Add Files
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <span className="text-sm text-gray-500">
                {files.length} file(s) selected
              </span>
            </div>

            {files.length > 0 && (
              <div className="space-y-2">
                {files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                    <span className="text-sm truncate max-w-xs">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => {
            reset();
            setFiles([]);
          }}>
            Clear
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            <Send className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Sending...' : 'Send Email'}
          </Button>
        </div>
      </form>
    </motion.div>
  );
}