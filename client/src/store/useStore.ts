import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  isOnline: boolean;
}

interface Project {
  id: string;
  name: string;
  progress: number;
  members: User[];
  deadline: string;
  status: 'Active' | 'Completed' | 'On Hold';
  description: string;
}

interface Task {
  id: string;
  title: string;
  assignee: User;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'Review' | 'Done';
  projectId: string;
}

interface Message {
  id: string;
  user: User;
  content: string;
  timestamp: string;
  channel: string;
}

interface FileItem {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedBy: User;
  uploadedAt: string;
  projectId: string;
  url: string;
}

interface Activity {
  id: string;
  user: User;
  action: string;
  target: string;
  timestamp: string;
}

interface AppState {
  currentUser: User;
  users: User[];
  projects: Project[];
  tasks: Task[];
  messages: Message[];
  files: FileItem[];
  activities: Activity[];
  notifications: number;
  sidebarCollapsed: boolean;
  darkMode: boolean;
  campaignMetrics: {
    impressions: number[];
    clicks: number[];
    conversions: number[];
    labels: string[];
  };
  teamProductivity: {
    completedThisWeek: number;
    pendingTasks: number;
  };
  
  // Actions
  setSidebarCollapsed: (collapsed: boolean) => void;
  setDarkMode: (dark: boolean) => void;
  moveTask: (taskId: string, newStatus: Task['status']) => void;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  markNotificationsRead: () => void;
}

// Mock data
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Jivi Ashwin',
    email: 'sarah@company.com',
    avatar: '',
    role: 'Marketing Manager',
    isOnline: true,
  },
  {
    id: '2',
    name: 'Mike Chen',
    email: 'mike@company.com',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    role: 'Creative Director',
    isOnline: true,
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    email: 'emma@company.com',
    avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    role: 'Designer',
    isOnline: false,
  },
  {
    id: '4',
    name: 'Alex Thompson',
    email: 'alex@company.com',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
    role: 'Content Writer',
    isOnline: true,
  },
];

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Summer Campaign 2024',
    progress: 75,
    members: [mockUsers[0], mockUsers[1], mockUsers[2]],
    deadline: '2024-02-15',
    status: 'Active',
    description: 'Complete summer marketing campaign with new brand visuals',
  },
  {
    id: '2',
    name: 'Product Launch Materials',
    progress: 45,
    members: [mockUsers[1], mockUsers[3]],
    deadline: '2024-02-28',
    status: 'Active',
    description: 'Marketing materials for Q1 product launch',
  },
  {
    id: '3',
    name: 'Brand Redesign',
    progress: 100,
    members: [mockUsers[0], mockUsers[2]],
    deadline: '2024-01-30',
    status: 'Completed',
    description: 'Complete brand identity overhaul and guidelines',
  },
];

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design hero banner',
    assignee: mockUsers[2],
    dueDate: '2024-02-10',
    priority: 'High',
    status: 'In Progress',
    projectId: '1',
  },
  {
    id: '2',
    title: 'Write campaign copy',
    assignee: mockUsers[3],
    dueDate: '2024-02-12',
    priority: 'Medium',
    status: 'To Do',
    projectId: '1',
  },
  {
    id: '3',
    title: 'Review final designs',
    assignee: mockUsers[0],
    dueDate: '2024-02-08',
    priority: 'High',
    status: 'Review',
    projectId: '2',
  },
  {
    id: '4',
    title: 'Social media assets',
    assignee: mockUsers[2],
    dueDate: '2024-02-15',
    priority: 'Low',
    status: 'Done',
    projectId: '1',
  },
];

const mockActivities: Activity[] = [
  {
    id: '1',
    user: mockUsers[2],
    action: 'uploaded new design for',
    target: 'Summer Campaign banner',
    timestamp: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    user: mockUsers[0],
    action: 'approved campaign for',
    target: 'Product Launch Materials',
    timestamp: '2024-01-15T09:15:00Z',
  },
  {
    id: '3',
    user: mockUsers[3],
    action: 'completed task',
    target: 'Content review and editing',
    timestamp: '2024-01-15T08:45:00Z',
  },
];

export const useStore = create<AppState>((set) => ({
  currentUser: mockUsers[0],
  users: mockUsers,
  projects: mockProjects,
  tasks: mockTasks,
  messages: [],
  files: [],
  activities: mockActivities,
  notifications: 3,
  sidebarCollapsed: false,
  darkMode: true,
  campaignMetrics: {
    impressions: [12000, 15000, 18000, 22000, 25000, 28000, 32000],
    clicks: [800, 950, 1200, 1400, 1600, 1800, 2100],
    conversions: [45, 52, 68, 75, 82, 95, 110],
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  teamProductivity: {
    completedThisWeek: 24,
    pendingTasks: 12,
  },

  setSidebarCollapsed: (collapsed) =>
    set((state) => ({ ...state, sidebarCollapsed: collapsed })),
  
  setDarkMode: (dark) =>
    set((state) => ({ ...state, darkMode: dark })),
  
  moveTask: (taskId, newStatus) =>
    set((state) => ({
      ...state,
      tasks: state.tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      ),
    })),
  
  addMessage: (message) =>
    set((state) => ({
      ...state,
      messages: [
        ...state.messages,
        {
          ...message,
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
        },
      ],
    })),
  
  markNotificationsRead: () =>
    set((state) => ({ ...state, notifications: 0 })),
}));