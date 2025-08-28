import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useTheme } from "next-themes";
import { Providers } from "@/components/providers/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Tours } from "@/pages/Tours";
import { TourDetails } from "@/pages/TourDetails";
import { Orders } from "@/pages/Orders";
import { Contact } from "@/pages/Contact";
import { useStore } from "@/store/useStore";
import "./i18n";
import "./App.css";
function AppContent() {
  const { theme: storeTheme } = useStore();
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme(storeTheme);
  }, [storeTheme, setTheme]);

  return (
    <div className="">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/tours/:id" element={<TourDetails />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

function App() {
  return (
    <Providers>
      <AppContent />
    </Providers>
  );
}

export default App;
