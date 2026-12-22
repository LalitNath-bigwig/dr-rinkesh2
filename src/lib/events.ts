// Lets any "Book for this" button pre-fill the booking form, then scrolls to it.
export const BOOK_EVENT = "prefill-booking";

export type BookingPrefill = { concern?: string; location?: string };

export function openBooking(prefill: BookingPrefill = {}) {
  window.dispatchEvent(new CustomEvent<BookingPrefill>(BOOK_EVENT, { detail: prefill }));
  document.getElementById("book")?.scrollIntoView();
}
