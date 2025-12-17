import { create } from "zustand";

export const useContactStore = create((set, get) => ({
  contacts: [
    { id: "1", name: "Aarav Sharma", phone: "9876543210", image: null },
    { id: "2", name: "Ananya Gupta", phone: "9123456780", image: null },
    { id: "3", name: "Rohan Verma", phone: "9988776655", image: null },
    { id: "4", name: "Priya Singh", phone: "9012345678", image: null },
    { id: "5", name: "Karan Mehta", phone: "9876501234", image: null },
    { id: "6", name: "Sneha Kapoor", phone: "9234567890", image: null },
    { id: "7", name: "Vikram Joshi", phone: "9876123456", image: null },
    { id: "8", name: "Isha Reddy", phone: "9123987654", image: null },
    { id: "9", name: "Aditya Nair", phone: "9988112233", image: null },
    { id: "10", name: "Meera Iyer", phone: "9011223344", image: null },
    { id: "11", name: "Siddharth Patel", phone: "9877098765", image: null },
    { id: "12", name: "Anjali Rao", phone: "9234123456", image: null },
    { id: "13", name: "Devansh Choudhary", phone: "9876549870", image: null },
    { id: "14", name: "Ritika Singh", phone: "9123678901", image: null },
    { id: "15", name: "Yash Kulkarni", phone: "9988779900", image: null },
    { id: "16", name: "Tanya Sharma", phone: "9012456789", image: null },
    { id: "17", name: "Manav Desai", phone: "9876234510", image: null },
    { id: "18", name: "Pooja Nair", phone: "9234987654", image: null },
    { id: "19", name: "Raghav Rathi", phone: "9988123456", image: null },
    { id: "20", name: "Nikita Kapoor", phone: "9011234567", image: null },
  ],

  addContact: (contact) =>
    set((state) => ({
      contacts: [...state.contacts, contact],
    })),

  updateContact: (id, updatedData) =>
    set((state) => ({
      contacts: state.contacts.map((contact) =>
        contact.id === id ? { ...contact, ...updatedData } : contact
      ),
    })),

  getContactById: (id) => get().contacts.find((contact) => contact.id === id),

  deleteContact: (id) =>
    set((state) => ({
      contacts: state.contacts.filter((contact) => contact.id !== id),
    })),

  searchContacts: (search) => {
    const text = search.toLowerCase();
    return get().contacts.filter(
      (contact) =>
        contact.name.toLowerCase().includes(text) ||
        contact.phone.includes(search)
    );
  },
}));
