import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from './firebase';

// Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: Date;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  color: string;
  popular: boolean;
  image?: string;
  features: string;
  category: string;
  status: string;
  createdAt: Date;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  area: number;
  message?: string;
  status: string;
  priority: string;
  createdAt: Date;
}

// User operations
export const getUsers = async (): Promise<User[]> => {
  const querySnapshot = await getDocs(collection(db, 'users'));
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as User));
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  const q = query(collection(db, 'users'), where('email', '==', email));
  const querySnapshot = await getDocs(q);
  if (querySnapshot.empty) return null;
  
  const doc = querySnapshot.docs[0];
  return { id: doc.id, ...doc.data() } as User;
};

// Service operations
export const getServices = async (): Promise<Service[]> => {
  const querySnapshot = await getDocs(collection(db, 'services'));
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as Service));
};

export const getServiceById = async (id: string): Promise<Service | null> => {
  const docRef = doc(db, 'services', id);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Service;
  }
  return null;
};

export const addService = async (service: Omit<Service, 'id' | 'createdAt'>): Promise<string> => {
  const docRef = await addDoc(collection(db, 'services'), {
    ...service,
    createdAt: new Date()
  });
  return docRef.id;
};

export const updateService = async (id: string, service: Partial<Service>): Promise<void> => {
  const docRef = doc(db, 'services', id);
  await updateDoc(docRef, service);
};

export const deleteService = async (id: string): Promise<void> => {
  const docRef = doc(db, 'services', id);
  await deleteDoc(docRef);
};

// Enquiry operations
export const getEnquiries = async (): Promise<Enquiry[]> => {
  const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as Enquiry));
};

export const getEnquiryById = async (id: string): Promise<Enquiry | null> => {
  const docRef = doc(db, 'enquiries', id);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Enquiry;
  }
  return null;
};

export const addEnquiry = async (enquiry: Omit<Enquiry, 'id' | 'createdAt'>): Promise<string> => {
  const docRef = await addDoc(collection(db, 'enquiries'), {
    ...enquiry,
    createdAt: new Date()
  });
  return docRef.id;
};

export const updateEnquiry = async (id: string, enquiry: Partial<Enquiry>): Promise<void> => {
  const docRef = doc(db, 'enquiries', id);
  await updateDoc(docRef, enquiry);
};

export const deleteEnquiry = async (id: string): Promise<void> => {
  const docRef = doc(db, 'enquiries', id);
  await deleteDoc(docRef);
}; 