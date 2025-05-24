import { create } from 'zustand';
import { Assignment, GeneratedPaper, WSMessage } from '@/types';
import { assignmentsApi } from '@/lib/api';

interface AssignmentStore {
  assignments: Assignment[];
  currentPaper: GeneratedPaper | null;
  isLoading: boolean;
  isCreating: boolean;
  wsStatus: 'connecting' | 'connected' | 'disconnected';
  generationProgress: Record<string, { progress: number; message: string; status: string }>;

  // Actions
  fetchAssignments: () => Promise<void>;
  fetchOutput: (id: string) => Promise<GeneratedPaper | null>;
  deleteAssignment: (id: string) => Promise<void>;
  regenerate: (id: string) => Promise<void>;
  setWsStatus: (status: 'connecting' | 'connected' | 'disconnected') => void;
  handleWsMessage: (msg: WSMessage) => void;
  updateAssignmentStatus: (id: string, status: Assignment['status']) => void;
}

export const useAssignmentStore = create<AssignmentStore>((set, get) => ({
  assignments: [],
  currentPaper: null,
  isLoading: false,
  isCreating: false,
  wsStatus: 'disconnected',
  generationProgress: {},

  fetchAssignments: async () => {
    set({ isLoading: true });
    try {
      const res = await assignmentsApi.getAll();
      set({ assignments: res.data.data || [] });
    } catch (e) {
      console.error('Failed to fetch assignments:', e);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchOutput: async (id: string) => {
    try {
      const res = await assignmentsApi.getOutput(id);
      const paper = res.data.data || null;
      set({ currentPaper: paper });
      return paper;
    } catch (e) {
      console.error('Failed to fetch output:', e);
      return null;
    }
  },

  deleteAssignment: async (id: string) => {
    try {
      await assignmentsApi.delete(id);
      set((state) => ({
        assignments: state.assignments.filter((a) => a._id !== id),
      }));
    } catch (e) {
      throw e;
    }
  },

  regenerate: async (id: string) => {
    try {
      await assignmentsApi.regenerate(id);
      get().updateAssignmentStatus(id, 'pending');
    } catch (e) {
      throw e;
    }
  },

  setWsStatus: (status) => set({ wsStatus: status }),

  handleWsMessage: (msg: WSMessage) => {
    if (msg.type === 'assignment_update' && msg.assignmentId) {
      const { assignmentId, status, progress, message } = msg;
      set((state) => ({
        generationProgress: {
          ...state.generationProgress,
          [assignmentId!]: {
            progress: progress || 0,
            message: message || '',
            status: status || 'processing',
          },
        },
      }));

      if (status === 'completed' || status === 'failed') {
        get().updateAssignmentStatus(assignmentId!, status as Assignment['status']);
        // Refresh assignments list
        setTimeout(() => get().fetchAssignments(), 500);
      }
    }
  },

  updateAssignmentStatus: (id: string, status: Assignment['status']) => {
    set((state) => ({
      assignments: state.assignments.map((a) =>
        a._id === id ? { ...a, status } : a
      ),
    }));
  },
}));
