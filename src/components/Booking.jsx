import { useState, useRef } from "react";

export default function BookingForm() {
  const [error, setError] = useState("");
  const [total, setTotal] = useState(0); // Total price display
  const dateRef = useRef(null);

  const PRICE_PER_HIGH_TEA = 1600; // Rs 1600 per 2 guests

  // Generate time slots between 10:00 and 16:00
  const timeSlots = [];
  for (let hour = 10; hour < 16; hour++) {
    timeSlots.push(`${hour.toString().padStart(2, "0")}:00`);
  }

  // Minimum date for 24-hour reservation
  const today = new Date();
  today.setDate(today.getDate() + 1);
  const minDate = today.toISOString().split("T")[0];

  // Open date picker programmatically
  const openDatePicker = () => {
    dateRef.current?.showPicker?.();
  };

  // Monday blocking
  const handleDateChange = (e) => {
    const selectedDate = new Date(e.target.value);
    const day = selectedDate.getDay(); // Sunday = 0, Monday = 1
    if (day === 1) {
      setError(
        "High Tea is not available on Mondays. Please select another day."
      );
      e.target.value = "";
    } else {
      setError("");
    }
  };

  // Update total price when guest number changes
  const handleGuestChange = (e) => {
    const guests = Number(e.target.value);
    if ([2, 4, 6, 8].includes(guests)) {
      const highTeaCount = guests / 2;
      setTotal(highTeaCount * PRICE_PER_HIGH_TEA);
    } else {
      setTotal(0);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const form = e.target;
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const date = form.date.value;
    const time = form.time.value;
    const guests = Number(form.guests.value);
    const message = form.message.value.trim();

    if (!date) {
      setError("Please select a date.");
      return;
    }

    const selectedDate = new Date(`${date}T${time}`);
    const now = new Date();

    // 24-hour rule
    if (selectedDate - now < 24 * 60 * 60 * 1000) {
      setError("Reservation must be made at least 24 hours in advance.");
      return;
    }

    // Guest rules
    if (![2, 4, 6, 8].includes(guests)) {
      setError("Guests must be 2, 4, 6, or 8.");
      return;
    }

    // Phone validation (numbers only, 7–15 digits)
    if (!/^\d{7,15}$/.test(phone)) {
      setError("Phone number must contain digits only (7–15 digits).");
      return;
    }

    const highTeaCount = guests / 2;

    // WhatsApp message
    const whatsappText = `
High Tea Reservation ☕🍰

Name: ${name}
Phone: ${phone}
Date: ${date}
Time: ${time}
Guests: ${guests}
High Tea Sets: ${highTeaCount}
Total: Rs ${total}

Message:
${message || "—"}
    `;

    // Send to both WhatsApp numbers
    const numbers = ["23054904055", "23059765151"];
    numbers.forEach((num) => {
      const whatsappUrl = `https://wa.me/${num}?text=${encodeURIComponent(
        whatsappText
      )}`;
      window.open(whatsappUrl, "_blank");
    });
  };

  return (
    <div className="whatsappsection bg-white">
      <form
        id="booking"
        onSubmit={handleSubmit}
        className="mx-auto p-5 max-w-2xl bg-white space-y-4"
      >
        <h3 className="text-xl font-serif text-center">High Tea Reservation</h3>

        {error && (
          <p className="text-red-600 text-sm bg-red-50 p-3 rounded">{error}</p>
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
          pattern="[0-9]{7,15}"
          title="Please enter numbers only (7–15 digits)"
          className="w-full p-3 border rounded"
        />

        {/* Date */}
        <div className="relative">
          <input
            ref={dateRef}
            name="date"
            type="date"
            required
            min={minDate}
            onChange={handleDateChange}
            className="w-full p-3 pr-10 border rounded appearance-none
              [&::-webkit-calendar-picker-indicator]:opacity-0
              [&::-webkit-calendar-picker-indicator]:-m-6
              [&::-webkit-inner-spin-button]:hidden
              [&::-webkit-clear-button]:hidden"
          />
          {/* Custom calendar icon */}
          <button
            type="button"
            onClick={openDatePicker}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center bg-transparent border-0 p-0 m-0 focus:outline-none text-[#c89b5c] transition hover:text-[#b3884f]"
            title="Open calendar"
          >
            <svg
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-6 h-6"
            >
              <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V9h14v11z" />
            </svg>
          </button>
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

        {/* Guests */}
        <div className="relative">
          <select
            name="guests"
            required
            onChange={handleGuestChange}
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

        {/* Total price */}
        {total > 0 && (
          <p className="text-right text-[#3a2a1a] font-semibold">
            Total: Rs {total}
          </p>
        )}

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
          className="w-3/4 rounded-md bg-[#b3884f] px-6 py-3 text-white font-medium shadow-sm transition hover:bg-[#445e1d] block mx-auto"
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
