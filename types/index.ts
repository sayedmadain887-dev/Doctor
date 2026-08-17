export interface User {
  id: string;
  email: string;
  password: string;
  fullName: string;
  phone: string;
  role: "patient" | "admin";
  avatar?: string;
  childName?: string;
  childAge?: number;
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  experience: number;
  education: string[];
  biography: string;
  image: string;
  availability: {
    day: string;
    slots: string[];
  }[];
  consultationFee: number;
  clinic: string;
  location: string;
  languages: string[];
  rating: number;
  reviewCount: number;
  isAvailable: boolean;
  gender: "male" | "female";
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number;
  price: number;
  status: "active" | "inactive";
  icon: string;
  category: string;
}

export interface Appointment {
  id: string;
  bookingId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  status: "upcoming" | "completed" | "cancelled" | "pending";
  childName?: string;
  childAge?: number;
  phone: string;
  email: string;
  notes?: string;
  createdAt: string;
  paymentStatus: "paid" | "pending" | "unpaid";
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  visitDate: string;
  diagnosis: string;
  notes: string;
  prescription: string[];
  attachments: string[];
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "appointment" | "booking" | "cancelled" | "message" | "system";
  read: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

export interface Review {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "hidden";
  createdAt: string;
}

export interface BookingStep {
  step: number;
  doctorId?: string;
  serviceId?: string;
  date?: string;
  time?: string;
  patientInfo?: {
    fullName: string;
    childName: string;
    childAge: number;
    phone: string;
    email: string;
    notes: string;
  };
}
