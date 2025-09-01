export interface User {
  farcasterId: string;
  displayName: string;
  profileUrl: string;
  bio?: string;
  location?: string;
}

export interface Task {
  taskId: string;
  posterId: string;
  title: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Completed' | 'Cancelled';
  compensation: string;
  timestampCreated: string;
  timestampExpires: string;
  location: string;
  category?: string;
  poster?: User;
}

export interface Application {
  applicationId: string;
  taskId: string;
  applicantId: string;
  timestampApplied: string;
  status: 'Pending' | 'Accepted' | 'Rejected';
}

export type TaskCategory = 'household' | 'errands' | 'tech' | 'creative' | 'tutoring' | 'other';
