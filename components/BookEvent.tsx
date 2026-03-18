'use client';

import {useState} from "react";
import {createBooking} from "@/lib/actions/booking.actions";

const BookEvent = ({eventId, slug}: {eventId: string, slug: string}) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const {success, error} = await createBooking(eventId, slug, email);

    if (success) setSubmitted(true);
    if (error) console.error(`Error creating booking`, error);
  }

  return (
    <div id="book-event">
      { submitted ? (
        <p className="text-sm">Thank you for signing up!</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" className="submit-button">Submit</button>
        </form>
      )}
    </div>
  )
}
export default BookEvent
