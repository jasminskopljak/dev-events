'use server';

import connectToDatabase from "@/lib/mongodb";
import Event from "@/database/event.model";
import {cacheLife} from "next/cache";

export const getSimilarEventsBySlug = async (slug: string) => {
  'use cache';
  cacheLife("hours");
  try {
    await connectToDatabase();

    const event = await Event.findOne({ slug });
    const similarEvents = await Event.find({ _id: { $ne: event._id }, tags: { $in: event.tags }}).lean();
    return JSON.parse(JSON.stringify(similarEvents));
  } catch (e) {
    return [];
  }
};