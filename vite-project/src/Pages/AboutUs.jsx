import React from "react";
import { motion } from "framer-motion";

export default function AboutUs() {
  const services = ["Design", "Digital Solution", "Strategy", "Branding"];

  return (
    <div className="relative min-h-screen bg-white flex flex-col items-center pt-30 lg:pt-38 py-12 lg:py-20">


      
      
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          
          <div className="relative flex justify-center lg:justify-start w-full">
            <img
              src="/image1.png"
              alt="Professional"
              className="w-2/5 sm:w-3/5 lg:w-4/5 h-auto rounded-lg shadow-lg object-cover"
            />
             
         <div className="absolute top-1/3 xs:top-1/4 sm:top-1/5 lg:top-1/8 -right-2 xs:-right-1 sm:-right-4 lg:-right-2 bg-gray-900 text-white rounded-2xl p-3 xs:p-4 sm:p-6 lg:p-12 shadow-xl flex flex-col items-center w-36 xs:w-40 sm:w-48 lg:w-56 h-36 xs:h-40 sm:h-48 lg:h-56">
         <div className="text-xl xs:text-2xl sm:text-3xl lg:text-5xl font-bold">04</div>
        <p className="text-xs xs:text-sm sm:text-base lg:text-2xl font-semibold mt-1 text-center">
         Years Experience
         </p>
         </div>
         </div>
            
          
          <div className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl font-bold uppercase tracking-widest mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text"
            >
              About Our Company
            </motion.h3>

            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-snug"
            >
              Empowering businesses with creative, reliable, and innovative digital solutions.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl"
            >
              With years of experience and a knack for creative problem-solving, our team brings 
              together diverse skills and expertise.
              <br /><br />
              Apexify Technologies supports your growth journey with client-centric, tailored solutions.
            </motion.p>
          </div>
        </div>

        
        <div className="mt-16 flex justify-end items-center gap-6 lg:gap-10 ml-4 lg:ml-0">
          
          
          <div className="flex justify-center items-center w-40 h-40 lg:w-44 lg:h-44 rounded-full bg-white border border-gray-300 text-center cursor-pointer transition-shadow duration-300 hover:shadow-lg group relative overflow-hidden">
            <span className="text-base lg:text-lg font-semibold z-10 relative">Discover More →</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </div>

          
          <div className="flex flex-col space-y-3">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center w-52 lg:w-60 p-3 rounded-2xl bg-white border border-gray-300 cursor-pointer hover:shadow-lg hover:text-blue-600 transition-all duration-300 text-lg lg:text-xl font-semibold"
              >
                <span>{service}</span>
                <span className="text-xl lg:text-2xl">→</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      
      <div className="mt-20 bg-[#0f1a2f] w-full py-16 px-4 sm:px-6 lg:px-8 text-white">
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          
          <div className="flex flex-col justify-center space-y-8 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Grow business <br /> with creative ideas
            </h2>

            <div className="space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Professional Agency</h3>
                  <p className="text-gray-300 text-lg lg:text-base">
                    Your trusted partner for innovative digital solutions.
                  </p>
                </div>
              </div>

              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Solutions Provider</h3>
                  <p className="text-gray-300 text-lg lg:text-base">
                    Apexify combines expertise and creativity to elevate your brand.
                  </p>
                </div>
              </div>
            </div>
          </div>

          
          <div>
            <div className="max-w-7xl mx-auto flex flex-col items-end text-right space-y-2">
              <h2 className="text-1xl sm:text-2xl font-semibold tracking-wider">We have worked for you</h2>

              <span className="text-5xl sm:text-7xl lg:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                SINCE 2021
              </span>
            </div>

            <div className="relative w-full flex justify-center mt-6">
              <img
                src="/about.webp"
                alt="Team working"
                className="w-full rounded-lg shadow-lg object-cover"
              />

              <motion.div
                className="absolute right-130 top-1/8 -translate-y-1/2"
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: 12,
                  ease: "linear",
                }}
              >
                <svg viewBox="0 0 300 300" className="w-36 sm:w-48 opacity-80">
                  <defs>
                    <path
                      id="circlePath"
                      d="
                        M 150,150
                        m -120,0
                        a 120,120 0 1,1 240,0
                        a 120,120 0 1,1 -240,0
                      "
                    />
                  </defs>

                  <text fill="#cccccc" fontSize="30" letterSpacing="4">
                    <textPath href="#circlePath">
                      Award winning creative website designs •
                    </textPath>
                  </text>
                </svg>
              </motion.div>
            </div>
          </div>
        </div>
      </div>


<div className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

    
    <div className="relative w-full">
      <div className="w-full p-12 rounded-3xl bg-gradient-to-b from-purple-600 via-purple-500 to-blue-500 text-white shadow-2xl">

        
        <img
          src="/11.png"
          alt="decor"
          className="absolute -top-8 -left-10 w-36 sm:w-44 rotate-120 drop-shadow-2xl"
        />

        
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-lg flex items-center justify-center shadow-xl">
            <img src="/Logo-Design.webp" className="w-10" />
          </div>

          <div>
            <h1 className="text-5xl sm:text-6xl font-extrabold">500+</h1>
            <p className="text-lg mt-2 font-medium leading-snug">
              Projects Delivered <br /> with Expertise and Excellence.
            </p>
          </div>
        </div>

        
        <div className="my-10 w-full border-t border-white/40"></div>

        
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-lg flex items-center justify-center shadow-xl">
            <img src="/SEO.webp" className="w-10" />
          </div>

          <div>
            <h1 className="text-5xl sm:text-6xl font-extrabold">30+</h1>
            <p className="text-lg mt-2 font-medium leading-snug">
              Awards Recognizing <br /> Our Commitment
            </p>
          </div>
        </div>

      </div>
    </div>

    
    <div className="flex flex-col justify-center space-y-8 lg:pl-10">
      <h4 className="text-blue-600 font-semibold uppercase tracking-widest text-3xl">
        Why Choose Us
      </h4>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
        Delivering excellence <br />
        through innovation, <br />
        commitment, and client-focused solutions.
      </h2>

      <p className="text-gray-600 text-lg leading-relaxed">
        At Apexify Technologies, we transform ideas into impactful digital
        experiences. With collaboration, innovation, and quality — we help
        brands grow and succeed.
      </p>

      <div className="space-y-4 mt-2">
        <div className="flex items-center gap-4">
          <div className="w-7 h-7 rounded-full border border-gray-800 flex items-center justify-center text-sm">✓</div>
          <span className="text-gray-800 text-lg">Expertise You Can Trust</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-7 h-7 rounded-full border border-gray-800 flex items-center justify-center text-sm">✓</div>
          <span className="text-gray-800 text-lg">Commitment to Quality</span>
        </div>
      </div>
    </div>
  </div>
</div>

        </div>

  );
}
