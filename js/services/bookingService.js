import { bookings as initialBookings } from '../data/bookings.js';
import { loadData, saveData } from '../utils/storage.js';

const BOOKINGS_KEY = 'bookings';

export const getBookings = () => loadData(BOOKINGS_KEY, initialBookings);

export const getBookingsByUser = (userId) => getBookings().filter((booking) => booking.userId === userId);

export const getBookingsByCourse = (courseId) => getBookings().filter((booking) => booking.courseId === courseId);

export const createBooking = (bookingData) => {
  const booking = { id: Date.now(), createdAt: new Date().toISOString(), ...bookingData };
  saveData(BOOKINGS_KEY, [...getBookings(), booking]);
  return booking;
};