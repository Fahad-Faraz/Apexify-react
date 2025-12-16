import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const servicesData = [
  { 
    title: "Web Development",
    description: "Building responsive, modern websites tailored to your business needs. We ensure seamless performance, user-friendly interfaces, and fully responsive layouts that enhance your online presence.",
    image: "/image3.webp"
  },
  { 
    title: "UI/UX Design",
    description: "Designing engaging and intuitive user experiences for web and mobile. We focus on usability, aesthetics, and seamless navigation to delight your users and boost engagement.",
    image: "/Graphic-Design.webp"
  },
  { 
    title: "Digital Marketing",
    description: "Creating campaigns to grow your brand presence and engagement. From social media to paid ads, we craft strategies that increase visibility and conversions.",
    image: "/Application.webp"
  },
  { 
    title: "SEO Optimization",
    description: "Improving website ranking and visibility to attract more organic traffic. Our SEO strategies are tailored to your business goals, ensuring long-term growth.",
    image: "/SEO.webp"
  },
  { 
    title: "Mobile App Development",
    description: "Developing sleek and user-friendly mobile applications for iOS and Android. We focus on performance, usability, and seamless integration with your business systems.",
    image: "/Logo-Design.webp"
  },
  { 
    title: "Brand Strategy",
    description: "Crafting powerful brand strategies to make your business stand out. We analyze, plan, and execute strategies that strengthen your brand identity and market presence.",
    image: "/Maintenance.webp"
  }
];

const testimonials = [
  {
    text: "Apexify built a website for me and they did a fantastic job! Muhammad was always responsive, helpful, and went the extra mile to make sure everything matched my expectations. The attention to detail and support was impressive!",
    name: "Brian Carter",
    position: "Marketing Manager"
  },
  {
    text: "Amazing service! They delivered exactly what I needed. Fast, professional, and very talented team. Highly recommended if you need high-quality development work.",
    name: "Sophia Williams",
    position: "Brand Director"
  },
  {
    text: "Their UI/UX design skills are top-notch! My app now feels modern, smooth, and user-friendly. Great work and great communication throughout the process.",
    name: "James Robert",
    position: "Product Owner"
  },
  {
    text: "Extremely professional team. The SEO improvements increased our organic traffic within weeks. Very impressed by their workflow and transparency!",
    name: "Emma Johnson",
    position: "SEO Manager"
  }
];

export default function Services() {

  const [current, setCurrent] = useState(0);

  // AUTO SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };


  return (
    <section className="w-full bg-white py-20 md:py-28">

      
      <div className="max-w-7xl mx-auto px-6 md:px-8">


        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h4 className="text-xl sm:text-3xl md:text-4xl font-bold tracking-wide">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              OUR SERVICES
            </span>
          </h4>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-2">
            What We Offer
          </h2>

          <p className="mt-4 text-gray-600 text-sm sm:text-base">
            From web development to digital marketing, we provide powerful and modern digital solutions.
          </p>
        </motion.div>


        
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl duration-300 p-6 flex flex-col items-center text-center"
            >

              <div className="w-full h-48 overflow-hidden rounded-lg mb-4">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-gray-600 text-sm sm:text-base flex-1 mb-4">
                {service.description}
              </p>

              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </div>



<div className="mt-28 relative max-w-7xl mx-auto px-6 md:px-8">

  
    <h2
    className="
    absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2
    text-5xl sm:text-6xl md:text-7xl lg:text-8xl
    font-extrabold
    text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text
    text-center
  "
   >
   Testimonial
  </h2>

  
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center pt-24">

    
    <div className="relative w-[80%] flex justify-center">

      
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-200 to-pink-300 rounded-xl blur-lg opacity-70"></div>

      <img
        src="/happy.webp"
        alt="Testimonial"
        className="relative w-full md:w-[70%] rounded-xl object-cover z-10"
      />
    </div>

    
    <motion.div
      key={current}
      initial={{ opacity: 0, x: 45 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="text-left"
    >
      <p className="text-gray-700 text-xl leading-relaxed mb-8">
        {testimonials[current].text}
      </p>

      <hr className="border-gray-300 w-3/4 mb-4" />

      <h3 className="text-xl font-bold text-gray-900">
        {testimonials[current].name}
      </h3>
      <p className="text-gray-500 text-sm">
        {testimonials[current].position}
      </p>

      {/* SLIDER DOTS */}
      <div className="flex gap-2 mt-4">
        {testimonials.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === current ? "bg-blue-600 scale-110" : "bg-gray-300"
            }`}
          ></div>
        ))}
      </div>
    </motion.div>

  </div>
</div>

            

       
<section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 mt-20 relative">

  
  <div className="absolute -top-8 -left-8 w-56 h-56 bg-blue-400/20 blur-3xl rounded-full"></div>
  <div className="absolute bottom-0 right-0 w-56 h-56 bg-purple-400/20 blur-3xl rounded-full"></div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">

    
    <div className="text-center md:text-left">

      <h4 className="text-2xl xl:text-xl mt-4 tracking-widest font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text uppercase">
        Our Digital Experience
      </h4>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mt-2">
        Leading the way in <br className="hidden sm:block" /> innovative solutions
      </h2>

      {/* CHECK LIST */}
      <ul className="mt-10 space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base">
        {[
          "Dedicated Project Managers",
          "100% Satisfaction Guarantee",
          "Bringing your vision to life"
        ].map((item, i) => (
          <li 
            key={i} 
            className="flex items-center justify-center md:justify-start gap-3"
          >
            <span className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-xs sm:text-sm">
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>

      {/* STATS CIRCLES */}
      <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-10 sm:gap-14 mt-10 sm:mt-12">

        {/* Circle 1 */}
        <div className="flex flex-col items-center group">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-[8px] sm:border-[10px] border-gray-200"></div>
            <div className="absolute inset-0 rounded-full border-[8px] sm:border-[10px] border-blue-600 border-t-transparent rotate-[220deg] transition-transform duration-700 group-hover:rotate-[360deg]"></div>
            <span className="text-lg sm:text-xl font-bold">58%</span>
          </div>
          <p className="mt-3 font-semibold text-gray-800 text-sm sm:text-base">
            Company Growth
          </p>
        </div>

        {/* Circle 2 */}
        <div className="flex flex-col items-center group">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-[8px] sm:border-[10px] border-gray-200"></div>
            <div className="absolute inset-0 rounded-full border-[8px] sm:border-[10px] border-purple-600 border-t-transparent rotate-[300deg] transition-transform duration-700 group-hover:rotate-[360deg]"></div>
            <span className="text-lg sm:text-xl font-bold">92%</span>
          </div>
          <p className="mt-3 font-semibold text-gray-800 text-sm sm:text-base">
            Satisfied Clients
          </p>
        </div>

      </div>
    </div>

    {/* ----- RIGHT SIDE (FAQ) ----- */}
    <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-5 sm:p-8 space-y-4 sm:space-y-5">

      {[
        {
          q: "What types of websites do you design and develop?",
          a: "We create corporate, e-commerce, personal and portfolio websites tailored to your goals."
        },
        {
          q: "Can you build mobile applications as well?",
          a: "Yes, we build Android and iOS applications using modern technologies."
        },
        {
          q: "Do I really need a website?",
          a: "A professional website builds trust, credibility and long-term business growth."
        },
        {
          q: "Can you help with SEO and digital marketing?",
          a: "Yes, we provide SEO and performance marketing to increase visibility and conversions."
        }
      ].map((item, i) => (
        <details key={i} className="group border-b last:border-none pb-3">
          <summary className="flex items-center justify-between cursor-pointer font-semibold text-sm sm:text-base text-gray-900">
            {item.q}
            <span className="transition-transform duration-300 group-open:rotate-180 text-sm">⌄</span>
          </summary>

          <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
            {item.a}
          </p>
        </details>
      ))}

    </div>

  </div>
</section>




        {/* ================= HOW WE WORK ================= */}
        <div className="mt-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-10"
          >
            <h4 className="text-lg sm:text-xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
              HOW WE WORK
            </h4>
            <h2 className="text-3xl font-semibold text-gray-900 mt-1">
              Bringing your project to life
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {[ 
              { number: "01", title: "Discovery & Consultation", icon: "🎯" },
              { number: "02", title: "Strategy & Planning", icon: "📋" },
              { number: "03", title: "Design & Development", icon: "🚀" },
              { number: "04", title: "Launch & Support", icon: "🤝" },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex flex-col items-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl"
                >
                  <span className="text-3xl">{step.icon}</span>
                </motion.div>

                <p className="text-sm text-gray-500 font-semibold mb-1">{step.number}</p>
                <h3 className="text-lg font-semibold text-gray-900 text-center">
                  {step.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>

      </div>  



      {/* ================= FULL SCREEN TESTIMONIALS ================= */}  
<div className="w-full min-h-screen bg-gradient-to-r from-blue-600 to-purple-700 flex flex-col items-center justify-center px-4 sm:px-6 relative overflow-hidden mt-20">

  
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: true }}
    className="mb-10 text-center"
  >
    <h2 className="text-3xl sm:text-5xl font-bold text-white">
      What people say
    </h2>
    <div className="w-24 sm:w-40 h-1 bg-white mx-auto mt-4"></div>
  </motion.div>

  
  <motion.div
    key={current}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6 }}
    className="bg-white/10 backdrop-blur-xl w-full max-w-xl sm:max-w-3xl p-6 sm:p-14 rounded-3xl shadow-2xl text-center text-white"
  >
    <p className="text-base sm:text-xl leading-relaxed text-white/90 mb-6 sm:mb-8">
      {testimonials[current].text}
    </p>

    <h3 className="text-xl sm:text-3xl font-bold">
      {testimonials[current].name}
    </h3>
    <p className="text-blue-100 text-xs sm:text-base">
      {testimonials[current].position}
    </p>

    <div className="mt-4 sm:mt-6 text-white/70 text-xs sm:text-sm">
      {current + 1} / {testimonials.length}
    </div>

    
    <div className="flex justify-center gap-4 mt-5 sm:mt-6">
      <button
        onClick={prevSlide}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-white/40 flex items-center justify-center hover:border-white transition"
      >
        ←
      </button>

      <button
        onClick={nextSlide}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-white/40 flex items-center justify-center hover:border-white transition"
      >
        →
      </button>
    </div>
  </motion.div>
</div>

    </section>
  );
}
