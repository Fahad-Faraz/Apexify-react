import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AboutUs from "./AboutUs";
import Services from "./Services";
import Projects from "./Projects";
import ContactUs from "./ContactUs";

export default function Home() {
  const [count, setCount] = useState(0);
  const target = 276;

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 20);
    const counter = setInterval(() => {
      start += increment;
      if (start >= target) {
        start = target;
        clearInterval(counter);
      }
      setCount(Math.floor(start));
    }, 20);
    return () => clearInterval(counter);
  }, []);

  return (
    <div className="relative w-full overflow-hidden">

      
      <section
        className="min-h-[110vh] bg-cover bg-center relative flex items-center justify-center py-16 px-4 sm:px-6 lg:py-20"
        style={{ backgroundImage: "url('/image.png')" }}
      >
       
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[20rem] items-center">

            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="z-10 flex flex-col justify-center lg:pl-16 w-full"
            >
              
              <h1 className="text-white font-semibold text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] leading-tight tracking-tight">
                DIGITAL
              </h1>

              
              <h1
                className="text-white font-bold mt-2 leading-none w-full text-left tracking-tight"
                style={{
                  fontSize: "clamp(3rem, 8vw, 8rem)"
                }}
              >
                EXPERIENCE
              </h1>
            </motion.div>

            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 flex flex-col items-start text-white space-y-4 lg:pr-8 mt-8 lg:mt-0"
            >
              
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-left"
              >
                <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">{count}</h3>
                <p className="text-base sm:text-lg md:text-xl mt-1 font-semibold">
                  Completed Projects
                </p>
              </motion.div>

              
              <p className="text-gray-200 text-sm sm:text-base md:text-lg max-w-full sm:max-w-md md:max-w-sm leading-snug">
                Transforming ideas into impactful digital experiences with custom
                websites, apps, and modern UI/UX design.
              </p>

              
              <Link
                to="/contactUs"
                className="px-6 sm:px-7 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base
                hover:bg-white hover:text-black transition"
              >
                Contact Us
              </Link>
            </motion.div>

          </div>
        </div>
      </section>

      {/* OTHER SECTIONS */}
      <AboutUs />
      <Services />
      <Projects />
      <ContactUs />

    </div>
  );
}
