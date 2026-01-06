export default function Includes() {
  // const items = [
  //   "Premium Tea Selection",
  //   "Savoury Bites - Sandwiches (veg and non-veg)",
  //   "Sweet Treats",
  //   "2-Hour Experience"
  // ];

  return (
    <section className="py-16 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl text-center font-serif mb-10 text-[#3a2a1a]">
        What’s Included
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        
          {/* <div className="bg-amber-100 text-[#3a2a1a] p-6 rounded-xl shadow text-center"> */}
            
            <div className="bg-beige text-[#3a2a1a] p-6 rounded-xl text-center shadow">
              <p className="title-color text-lg"><b> 1 Premium Teapot</b></p>
              Any of your choice
            

          </div>
          <div className="bg-beige text-[#3a2a1a] p-6 rounded-xl shadow text-center">
            <p className="title-color text-lg"><b>Savoury Bites</b></p>
            Scones & cream, sandwiches and Samoussa
            
            
          </div>
          <div className="bg-beige text-[#3a2a1a] p-6 rounded-xl shadow text-center">
            <p className="title-color text-lg"><b>Sweet Treats</b></p>
            5 variety of cakes 
            
            
          </div>
          <div className="bg-beige text-[#3a2a1a] p-6 rounded-xl shadow text-center">
            <p className="title-color text-lg"><b>Water refill</b> </p>
            Up to 3 times

          </div>
      
      </div>

      <p className="text-center mt-6 italic text-[#3a2a1a]">
        From Rs 1600 for 2 persons · Advance booking required
      </p>
    </section>
  );
}
