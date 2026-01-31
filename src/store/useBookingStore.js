import { create } from "zustand";
import { persist } from "zustand/middleware";

const useBookingStore = create(
  persist(
    (set, get) => ({

      step: 1,

      user: {
        name: "",
        email: "",
        phone: "",
      },

      schedule: {
        date: "",
        time: "",
      },

      selectedPackage: null,

      bookings: [],

      setStep: (step) => set({ step }),

      setUser: (data) =>
        set((state) => ({
          user: { ...state.user, ...data },
        })),

      setSchedule: (data) =>
        set((state) => ({
          schedule: { ...state.schedule, ...data },
        })),

      setPackage: (pkg) => set({ selectedPackage: pkg }),

      saveBooking: () => {
        const { user, schedule, selectedPackage, bookings } = get();

        const newBooking = {
          id: Date.now(),
          user,
          schedule,
          package: selectedPackage,
          createdAt: new Date().toISOString(),
        };

        set({
          bookings: [...bookings, newBooking],
        });
      },

      resetForm: () =>
        set({
          step: 1,

          user: {
            name: "",
            email: "",
            phone: "",
          },

          schedule: {
            date: "",
            time: "",
          },

          selectedPackage: null,
        }),

    }),
    {
      name: "booking-storage",
    }
  )
);

export default useBookingStore;