// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Summary from "./pages/Summary";
import Experience from "./pages/Experience";
import Ventures from "./pages/Ventures";
import Contact from "./pages/Contact";
import BackgroundDecor from "./components/BackgroundDecor";

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen overflow-hidden text-slate-100 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {/* Glowing background shapes */}
        <BackgroundDecor />

        {/* Main content container */}
        <div className="relative w-[90%] sm:w-[85%] lg:w-[80%] xl:w-[75%] mx-auto py-6">
          {/* Navbar stays on top of the gradient */}
          <Navbar />

          {/* Glassmorphism card for the actual page */}
          <main className="mt-6 rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl backdrop-blur">
            <div className="px-5 sm:px-8 md:px-10 lg:px-12">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/summary" element={<Summary />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/ventures" element={<Ventures />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
