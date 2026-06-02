/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import { Home } from "@/src/pages/Home";
import { Contact } from "@/src/pages/Contact";
import { Collections } from "@/src/pages/Collections";
import { About } from "@/src/pages/About";
import { ScrollToTop } from "@/src/components/ScrollToTop";
import { ScrollProgress } from "@/src/components/ScrollProgress";

import { BackgroundEffects } from "@/src/components/BackgroundEffects";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <ScrollProgress />
      <div className="bg-[#050505] text-white min-h-screen selection:bg-[var(--color-brand-purple)] selection:text-white relative">
        <BackgroundEffects />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </div>
    </Router>
  );
}
