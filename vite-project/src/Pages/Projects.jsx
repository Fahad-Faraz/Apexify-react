import React from "react";
import { motion } from "framer-motion";

const projectsData = [
  {
    title: "E-commerce Platform",
    description:
      "A fully functional online store with modern UI, payment gateway integration, and admin dashboard.",
    image: "/copy.webp",
  },
  {
    title: "Corporate Website",
    description:
      "Responsive corporate website showcasing services, team, and portfolio with smooth animations.",
    image: "/copy-1.webp",
  },
  {
    title: "Mobile App Design",
    description:
      "UI/UX design for mobile application, focusing on user-friendly experience and modern aesthetics.",
    image: "/9-1.jpg",
  },
  {
    title: "Digital Marketing Campaign",
    description:
      "Complete marketing strategy and execution to boost brand awareness and conversions.",
    image: "/10.jpg",
  },
  {
    title: "Brand Identity Design",
    description:
      "Creating logos, typography, and visual guidelines for a cohesive brand identity.",
    image: "/12.jpg",
  },
  {
    title: "Custom Web Application",
    description:
      "Tailored web app with secure login, dashboards, and analytics for business growth.",
    image: "/13.jpg",
  },
];

export default function Projects() {
  return (
    <section className="w-full bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h4 className="
            text-transparent bg-clip-text 
            bg-gradient-to-r from-blue-800 via-purple-500 to-indigo-600
            font-bold tracking-wide text-xl sm:text-2xl
          ">
            OUR PROJECTS
          </h4>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-2">
            Recent Works
          </h2>

          <p className="mt-4 text-gray-600 text-sm sm:text-base max-w-3xl mx-auto">
            Explore a selection of our projects created with creativity and innovation.
          </p>
        </motion.div>

        
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div
                className="
                backdrop-blur-2xl bg-white/30 
                border border-white/40 
                shadow-xl rounded-3xl overflow-hidden 
                transition-all duration-500
                group hover:scale-[1.06] hover:-translate-y-4
                hover:shadow-[0_15px_45px_rgba(80,50,200,0.35)]
                hover:border-transparent
                "
              >
                
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-60 object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                
                <div
                  className="
                  p-6 transition-all duration-500 
                  group-hover:bg-gradient-to-br 
                  group-hover:from-blue-50 
                  group-hover:via-purple-100 
                  group-hover:to-indigo-100
                  "
                >
                  <h3
                    className="
                    text-xl font-semibold text-gray-900 
                    transition group-hover:text-purple-700
                    "
                  >
                    {project.title}
                  </h3>

                  <p
                    className="
                    mt-2 text-gray-700 text-sm 
                    transition group-hover:text-gray-900
                    "
                  >
                    {project.description}
                  </p>

                  <div
                    className="
                    mt-4 flex items-center gap-2 
                    text-transparent bg-clip-text 
                    bg-gradient-to-r from-blue-600 to-purple-600
                    opacity-0 group-hover:opacity-100 
                    transition duration-500
                    "
                  >
                    <span className="font-medium">View More</span>
                    <span className="text-xl">→</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
