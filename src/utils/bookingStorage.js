const STORAGE_KEY = 'sprouts_and_lands_bookings_v1';

export function loadBookings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookings(bookings) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

export function generateUniqueBookingId(existingBookings) {
  const existingIds = new Set(existingBookings.map((b) => b.bookingId.toUpperCase()));
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let candidate = '';
  do {
    let suffix = '';
    for (let i = 0; i < 6; i += 1) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    candidate = `SAL-2027-${suffix}`;
  } while (existingIds.has(candidate));
  return candidate;
}

export function createBooking({ fullName, email, platform }) {
  const existing = loadBookings();
  const bookingId = generateUniqueBookingId(existing);
  const record = {
    bookingId,
    fullName: fullName.trim(),
    email: email.trim(),
    platform,
    price: 'Free',
    releaseDate: '24 February 2027',
    releaseTime: '3:30 PM IST',
    createdAt: new Date().toISOString(),
  };
  const updated = [record, ...existing];
  saveBookings(updated);
  return { record, allBookings: updated };
}

export function findBookingById(bookingId) {
  const normalized = bookingId.trim().toUpperCase();
  if (!normalized) return null;
  const existing = loadBookings();
  return existing.find((item) => item.bookingId.toUpperCase() === normalized) || null;
}

export function isValidEmail(email) {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

