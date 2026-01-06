// src/components/Hero.jsx

import highTea from "../assets/high-tea.png";

export default function Hero() {
  return (
    <section
      aria-label="High Tea Experience"
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
      style={{ backgroundImage: `url(${highTea})` }}
    >
      {/* Soft luxury overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#f6efe6]/95 via-[#f6efe6]/80 to-transparent"
      />

      {/* Content wrapper (NOT full width) */}
      <div className="relative z-10 w-full justify-items-center">
        <div className="mx-auto max-w-7xl px-6 md:px-16 items-center justify-center">
          <img className="logo-mdt mb-1 my-0 mx-auto center justify-center" src="/src/assets/mdtlogo.svg"></img>

          <h1 className="font-serif text-4xl md:text-6xl text-[#3a2a1a] leading-tight mb-4">
            High Tea
          </h1>

          <p className="text-lg text-[#5a4634] mb-2">
            Experience in <strong>Moka, Mauritius</strong>
          </p>

          <p className="text-sm text-[#6b5845] italic mb-8 max-w-md">
            Perfect for birthdays, catch-ups & relaxing afternoons
          </p>

          <div className="cta">
            <a
              href="#booking"
              className="rounded-md bg-[#b3884f] px-6 py-3 text-white font-medium shadow-sm transition hover:bg-[#445e1d]"
            >
              Book Your High Tea
            </a>

            {/* <a
              href="https://wa.me/23054904055"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-[#2f6b4f] px-6 py-3 text-white font-medium shadow-sm transition hover:bg-[#25553f]"
            >
              WhatsApp Reservation
            </a> */}
          </div>

          <p className="mt-6 text-xs text-[#6b5845] italic">
            By reservation only • Limited slots available
          </p>
        </div>

        
      </div>
    </section>
  );
}
