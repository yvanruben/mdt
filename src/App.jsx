import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


import Hero from "./components/hero";
import Includes from "./components/Includes";
import Gallery from "./components/Gallery";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
<div className="mx-auto">
  <Hero />
</div>

      <Includes />

<div className="mx-auto gallery">
      <Gallery />
</div>
      <Booking />
      <Footer />
    </>
  );
}

