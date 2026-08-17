"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, Doctor, Service, Appointment, MedicalRecord, Notification, Conversation, Review, BookingStep } from "@/types";
import { mockUsers, mockDoctors, mockServices, mockAppointments, mockMedicalRecords, mockNotifications, mockConversations, mockReviews } from "@/data/mock";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => { success: boolean; message: string };
  register: (data: { fullName: string; email: string; phone: string; password: string }) => { success: boolean; message: string };
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

interface DataState {
  doctors: Doctor[];
  services: Service[];
  appointments: Appointment[];
  medicalRecords: MedicalRecord[];
  notifications: Notification[];
  conversations: Conversation[];
  reviews: Review[];
  addDoctor: (doctor: Doctor) => void;
  updateDoctor: (id: string, data: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;
  addService: (service: Service) => void;
  updateService: (id: string, data: Partial<Service>) => void;
  deleteService: (id: string) => void;
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (id: string, data: Partial<Appointment>) => void;
  cancelAppointment: (id: string) => void;
  addNotification: (notification: Notification) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: (userId: string) => void;
  addMessage: (conversationId: string, message: any) => void;
  addReview: (review: Review) => void;
  updateReview: (id: string, data: Partial<Review>) => void;
  deleteReview: (id: string) => void;
}

interface BookingState {
  bookingStep: number;
  bookingData: BookingStep;
  setBookingStep: (step: number) => void;
  setBookingData: (data: Partial<BookingStep>) => void;
  resetBooking: () => void;
}

interface UIState {
  sidebarOpen: boolean;
  theme: "light" | "dark";
  language: "ar";
  toast: { show: boolean; message: string; type: "success" | "error" | "warning" | "info" } | null;
  toggleSidebar: () => void;
  setTheme: (theme: "light" | "dark") => void;
  showToast: (message: string, type: "success" | "error" | "warning" | "info") => void;
  hideToast: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (email: string, password: string) => {
      const users = [
  ...mockUsers,
  ...JSON.parse(localStorage.getItem("registered-users") || "[]"),
];
        const user = users.find((u: User) => u.email === email && u.password === password);
        if (user) {
          set({ user, isAuthenticated: true });
          return { success: true, message: "تم تسجيل الدخول بنجاح" };
        }
        return { success: false, message: "البريد الإلكتروني أو كلمة المرور غير صحيحة" };
      },
      register: (data) => {
        const users = [
  ...mockUsers,
  ...JSON.parse(localStorage.getItem("registered-users") || "[]"),
];
        if (users.find((u: User) => u.email === data.email)) {
          return { success: false, message: "البريد الإلكتروني مستخدم بالفعل" };
        }
        const newUser: User = {
          id: `u${Date.now()}`,
          ...data,
          role: "patient",
          createdAt: new Date().toISOString(),
        };
        users.push(newUser);
        localStorage.setItem("registered-users", JSON.stringify(users));
        set({ user: newUser, isAuthenticated: true });
        return { success: true, message: "تم إنشاء الحساب بنجاح" };
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      updateProfile: (data) => {
        const { user } = get();
        if (user) {
          const updatedUser = { ...user, ...data };
          set({ user: updatedUser });
        }
      },
    }),
    { name: "auth-store" }
  )
);

export const useDataStore = create<DataState>()(
  persist(
    (set, get) => ({
      doctors: mockDoctors,
      services: mockServices,
      appointments: mockAppointments,
      medicalRecords: mockMedicalRecords,
      notifications: mockNotifications,
      conversations: mockConversations,
      reviews: mockReviews,
      addDoctor: (doctor) => set((state) => ({ doctors: [...state.doctors, doctor] })),
      updateDoctor: (id, data) =>
        set((state) => ({
          doctors: state.doctors.map((d) => (d.id === id ? { ...d, ...data } : d)),
        })),
      deleteDoctor: (id) =>
        set((state) => ({ doctors: state.doctors.filter((d) => d.id !== id) })),
      addService: (service) => set((state) => ({ services: [...state.services, service] })),
      updateService: (id, data) =>
        set((state) => ({
          services: state.services.map((s) => (s.id === id ? { ...s, ...data } : s)),
        })),
      deleteService: (id) =>
        set((state) => ({ services: state.services.filter((s) => s.id !== id) })),
      addAppointment: (appointment) =>
        set((state) => ({ appointments: [...state.appointments, appointment] })),
      updateAppointment: (id, data) =>
        set((state) => ({
          appointments: state.appointments.map((a) => (a.id === id ? { ...a, ...data } : a)),
        })),
      cancelAppointment: (id) =>
        set((state) => ({
          appointments: state.appointments.map((a) =>
            a.id === id ? { ...a, status: "cancelled" as const } : a
          ),
        })),
      addNotification: (notification) =>
        set((state) => ({ notifications: [notification, ...state.notifications] })),
      markNotificationAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),
      markAllNotificationsAsRead: (userId) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.userId === userId ? { ...n, read: true } : n
          ),
        })),
      addMessage: (conversationId, message) =>
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === conversationId
              ? { ...c, messages: [...c.messages, message], lastMessage: message.content, lastMessageTime: message.timestamp }
              : c
          ),
        })),
      addReview: (review) => set((state) => ({ reviews: [...state.reviews, review] })),
      updateReview: (id, data) =>
        set((state) => ({
          reviews: state.reviews.map((r) => (r.id === id ? { ...r, ...data } : r)),
        })),
      deleteReview: (id) =>
        set((state) => ({ reviews: state.reviews.filter((r) => r.id !== id) })),
    }),
    { name: "data-store" }
  )
);

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      bookingStep: 1,
      bookingData: { step: 1 },
      setBookingStep: (step) => set({ bookingStep: step }),
      setBookingData: (data) =>
        set((state) => ({ bookingData: { ...state.bookingData, ...data } })),
      resetBooking: () => set({ bookingStep: 1, bookingData: { step: 1 } }),
    }),
    { name: "booking-store" }
  )
);

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      theme: "light",
      language: "ar",
      toast: null,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setTheme: (theme) => set({ theme }),
      showToast: (message, type) => set({ toast: { show: true, message, type } }),
      hideToast: () => set({ toast: null }),
    }),
    { name: "ui-store" }
  )
);
