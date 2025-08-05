import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  orderBy, 
  serverTimestamp,
  onSnapshot 
} from 'firebase/firestore';
import { db } from '../firebase';

export interface Task {
  id?: string;
  text: string;
  completed: boolean;
  createdBy: string;
  createdByEmail: string;
  createdAt: any;
  updatedAt?: any;
}

export const taskService = {
  // Get all tasks with real-time updates
  subscribeToTasks: (callback: (tasks: Task[]) => void) => {
    const q = query(collection(db, 'tasks'), orderBy('createdAt', 'desc'));
    
    return onSnapshot(q, (querySnapshot) => {
      const tasks: Task[] = [];
      querySnapshot.forEach((doc) => {
        tasks.push({ id: doc.id, ...doc.data() } as Task);
      });
      callback(tasks);
    });
  },

  // Add a new task
  addTask: async (task: Omit<Task, 'id' | 'createdAt'>) => {
    const taskData = {
      ...task,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    
    const docRef = await addDoc(collection(db, 'tasks'), taskData);
    return docRef.id;
  },

  // Update a task
  updateTask: async (taskId: string, updates: Partial<Task>) => {
    const taskRef = doc(db, 'tasks', taskId);
    const updateData = {
      ...updates,
      updatedAt: serverTimestamp()
    };
    
    await updateDoc(taskRef, updateData);
  },

  // Delete a task
  deleteTask: async (taskId: string) => {
    const taskRef = doc(db, 'tasks', taskId);
    await deleteDoc(taskRef);
  },

  // Toggle task completion
  toggleTask: async (taskId: string, completed: boolean) => {
    await taskService.updateTask(taskId, { completed });
  }
}; 