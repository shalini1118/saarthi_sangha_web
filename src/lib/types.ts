
// Type for a single Contact inquiry
export interface Contact {
  ContactId: number;
  UserId: number | null;
  Name: string;
  Phone: string;
  Email: string;
  Message: string;
  IsContacted: boolean;
  Remarks: string | null;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

// Type for the full API response from the /contact/get endpoint
export interface ContactsApiResponse {
  statusCode: number;
  message: string;
  data: {
    contacts: Contact[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  success: true;
}
// Type for a single "Join Us" submission
export interface JoinUsSubmission {
  id: number;
  name: string;
  email: string;
  phone?: string;
  reason: 'Share Your Story' | 'Become a Mentor' | 'Join as a Counselor' | 'Volunteer With Us' | 'Donate & Support';
  message: string;
  status: 'New' | 'Contacted' | 'In Review' | 'Archived';
  isContacted: boolean;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

// Type for the full API response from the /get endpoint
export interface JoinUsApiResponse {
  statusCode: number;
  message: string;
  data: {
    joinUs: JoinUsSubmission[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  success: true;
}