import { Task, User } from '../types';

export const mockUsers: User[] = [
  {
    farcasterId: '1',
    displayName: 'Sarah Chen',
    profileUrl: 'https://example.com/sarah',
    bio: 'Graphic designer and plant enthusiast',
    location: 'Downtown'
  },
  {
    farcasterId: '2', 
    displayName: 'Mike Johnson',
    profileUrl: 'https://example.com/mike',
    bio: 'Tech consultant and dog walker',
    location: 'Uptown'
  },
  {
    farcasterId: '3',
    displayName: 'Emma Rodriguez',
    profileUrl: 'https://example.com/emma', 
    bio: 'College student and tutor',
    location: 'Campus Area'
  }
];

export const mockTasks: Task[] = [
  {
    taskId: '1',
    posterId: '1',
    title: 'Help move furniture to new apartment',
    description: 'Need 2-3 people to help move a couch, dining table, and some boxes. Should take about 2-3 hours. Truck already rented.',
    status: 'Open',
    compensation: '$75',
    timestampCreated: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    timestampExpires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    location: 'Downtown',
    category: 'household',
    poster: mockUsers[0]
  },
  {
    taskId: '2',
    posterId: '2',
    title: 'Dog walking for the weekend',
    description: 'Going out of town and need someone to walk my golden retriever twice a day. Very friendly dog, loves treats.',
    status: 'Open',
    compensation: '$50/day',
    timestampCreated: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    timestampExpires: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    location: 'Uptown',
    category: 'other',
    poster: mockUsers[1]
  },
  {
    taskId: '3',
    posterId: '3',
    title: 'Math tutoring for high school algebra',
    description: 'Looking for someone to help with algebra homework and test prep. 2 sessions per week, 1 hour each.',
    status: 'Open',
    compensation: '$30/hour',
    timestampCreated: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    timestampExpires: new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString(),
    location: 'Campus Area',
    category: 'tutoring',
    poster: mockUsers[2]
  },
  {
    taskId: '4',
    posterId: '1',
    title: 'Website design for small business',
    description: 'Need a simple website for my coffee shop. Looking for someone with design experience who can work with WordPress.',
    status: 'Open', 
    compensation: '$300',
    timestampCreated: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    timestampExpires: new Date(Date.now() + 96 * 60 * 60 * 1000).toISOString(),
    location: 'Downtown',
    category: 'creative',
    poster: mockUsers[0]
  },
  {
    taskId: '5',
    posterId: '2',
    title: 'Grocery shopping and delivery',
    description: 'Need someone to do weekly grocery shopping and deliver to my apartment. Will provide list and payment info.',
    status: 'In Progress',
    compensation: '$25',
    timestampCreated: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    timestampExpires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    location: 'Uptown',
    category: 'errands',
    poster: mockUsers[1]
  }
];
