import { useState } from "react";

export default function BookingForm() {
  const [error, setError] = useState("");

  // Generate time slots between 10:00 and 16:00
  const timeSlots = [];
  for (let hour = 10; hour < 16; hour++) {
    timeSlots.push(`${hour.toString().padStart(2, "0")}:00`);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const form = e.target;
    const name = form.name.value;
    const phone = form.phone.value;
    const date = form.date.value;
    const time = form.time.value;
    const guests = Number(form.guests.value);
    const message = form.message.value;

    const selectedDate = new Date(`${date}T${time}`);
    const now = new Date();

    // ⏱ 24-hour rule
    if (selectedDate - now < 24 * 60 * 60 * 1000) {
      setError("Reservation must be made at least 24 hours in advance.");
      return;
    }

    // 📅 Day restriction
    const day = selectedDate.getDay();
    if (day === 0 || day === 6) {
      setError("Booking is not available from Saturday night to Monday.");
      return;
    }

    // 👥 Guest rules
    if (![2, 4, 6, 8].includes(guests)) {
      setError("Guests must be 2, 4, 6, or 8.");
      return;
    }

    const highTeaCount = guests / 2;

    // 📲 WhatsApp message
    const whatsappText = `
High Tea Reservation ☕🍰

Name: ${name}
Phone: ${phone}
Date: ${date}
Time: ${time}
Guests: ${guests}
High Tea Sets: ${highTeaCount}

Message:
${message || "—"}
    `;

    const whatsappUrl = `https://wa.me/23054904055?text=${encodeURIComponent(
      whatsappText
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="whatsappsection bg-white">
      <form
        id="booking"
        onSubmit={handleSubmit}
        className="mx-auto p-5 max-w-2xl bg-white space-y-4"
      >
        <h3 className="text-xl font-serif text-center">
          High Tea Reservation
        </h3>

        {error && (
          <p className="text-red-600 text-sm bg-red-50 p-3 rounded">
            {error}
          </p>
        )}

        <h2 className="text-3xl text-center font-serif mb-10 text-[#3a2a1a]">
          Booked Now
        </h2>

        {/* Name */}
        <input
          name="name"
          placeholder="Your Name"
          required
          className="w-full p-3 border rounded"
        />

        {/* Phone */}
        <input
          name="phone"
          type="tel"
          placeholder="Phone Number"
          required
          className="w-full p-3 border rounded"
        />

        {/* Date */}
        <div className="relative">
          <input
            name="date"
            type="date"
            required
            className="w-full p-3 pr-10 border rounded appearance-none"
          />
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-tea pointer-events-none"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V9h14v11z" />
          </svg>
        </div>

        {/* Time slots */}
        <div className="relative">
          <select
            name="time"
            required
            className="w-full p-3 pr-10 border rounded appearance-none"
          >
            <option value="">Select Time Slot</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-tea pointer-events-none"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M7 10l5 5 5-5H7z" />
          </svg>
        </div>

        {/* Guests — FIXED with padding + custom arrow */}
        <div className="relative">
          <select
            name="guests"
            required
            className="w-full p-3 pr-10 border rounded appearance-none"
          >
            <option value="">Number of Guests</option>
            <option value="2">2 Guests → 1 High Tea</option>
            <option value="4">4 Guests → 2 High Tea</option>
            <option value="6">6 Guests → 3 High Tea</option>
            <option value="8">8 Guests → 4 High Tea</option>
          </select>
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-tea pointer-events-none"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M7 10l5 5 5-5H7z" />
          </svg>
        </div>

        {/* Message */}
        <textarea
          name="message"
          rows="3"
          placeholder="Special requests (optional)"
          className="w-full p-3 border rounded"
        />

        {/* Submit */}
        <button
          type="submit"
          className="w-3/4 bg-tea text-white py-3 rounded-lg text-lg block mx-auto"
        >
          Reserve via WhatsApp
        </button>

        <p className="text-xs text-center text-gray-500">
          Reservation only • Limited slots • WhatsApp confirmation
        </p>
      </form>
    </div>
  );
}
