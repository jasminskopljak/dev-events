'use server';

import connectToDatabase from "@/lib/mongodb";
import Booking from "@/database/booking.model";

export const createBooking = async (eventId: string, slug: string, email: string) => {
  try {
    await connectToDatabase();
    const booking = await Booking.create({ eventId, slug, email });
    return { success: true, booking: JSON.parse(JSON.stringify(booking)) };
  } catch (error) {
    console.log(`Error creating booking for event ${slug}`);
    return { success: false, error: error}
  }
};