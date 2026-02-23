'use server';

import connectToDatabase from "@/lib/mongodb";
import Booking from "@/database/booking.model";

export const createBooking = async (eventId: string, slug: string, email: string) => {
  try {
    await connectToDatabase();
    const booking = (await Booking.create({ eventId, slug, email })).lean();
    return { success: true, booking };
  } catch (error) {
    console.log(`Error creating booking for event ${slug}`);
    return { success: false, error: error}
  }
};