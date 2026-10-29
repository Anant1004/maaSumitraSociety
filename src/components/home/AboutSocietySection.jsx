import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaHeartbeat, FaAward } from 'react-icons/fa';
import { fadeUp, slideLeft, slideRight } from '../../animations/variants';
import aboutImg from '../../assets/about.jpeg';
import rightImg from '../../assets/aboutRight.jpeg';
import { FaArrowTrendUp } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';

export default function AboutSocietySection() {
    const navigate = useNavigate();
  return (
    <section id="about-section" className="py-16 md:py-24 bg-white text-[#111827] relative overflow-hidden">
      {/* Ambient Radial Spotlights */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#1E40AF]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F59E0B]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-full mx-auto px-6 sm:px-10 lg:px-16 relative z-10 space-y-12">

        {/* Section Header */}
        <div className="text-center space-y-3">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className=""
          >
            {/* <FaShieldAlt className="text-[#F59E0B]" /> */}
            <span className='text-red-600 font-extrabold text-lg text-bold sm:text-semibold'>About Us</span>
          </motion.div>

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0F172A] tracking-tight"
          >
            Manju Aryan Educational & Welfare Society
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 via-amber-500 to-navy-800 mx-auto rounded-full" />
        </div>

        {/* Two-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column: Narrative Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideRight}
            className="lg:col-span-7"
          >
            <div className="">


              <div className="space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
                <p>
                  <strong className="font-bold text-[#0F172A]">Manju Aryan Educational and Welfare Society</strong> (Registration No.: <strong className="font-bold text-[#0F172A]">13</strong>, Year: <strong className="font-bold text-[#0F172A]">2007–08</strong>) is a leading and reputed registered educational and welfare society based in <strong className="font-bold text-[#0F172A]">Bokaro, Jharkhand</strong>. For more than one and a half decades, the Society has been working with unwavering dedication to promote higher education, empower rural youth through skill development, and improve the socio-economic conditions of underprivileged communities across both rural and urban areas of Bokaro and throughout Jharkhand. Our mission is to ensure that quality higher education is accessible to every section of society.
                </p>

                <p>
                  The Society is actively engaged not only in the field of education but also in environmental conservation and healthcare. It undertakes significant initiatives for awareness, prevention, and support related to HIV/AIDS, tuberculosis (TB), cancer, leprosy, and other critical diseases.
                </p>

                <p>
                  In addition, the Society has proposed several welfare initiatives, including the establishment of orphanages, old-age homes, gaushalas (cow shelters), healthcare centers, and educational institutions. With the continued support and cooperation of the community, these initiatives will soon be dedicated to serving the poor, helpless, backward, and underprivileged sections of society.
                </p>
                    <button className="px-4 py-2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-lg border-l-4 border-[#B91C1C]" onClick={() => navigate('/about-society')}>Read More <FaArrowTrendUp /></button>

                
              </div>
            </div>
          </motion.div>

          {/* Right Column: Image Showcase Section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideLeft}
            className="lg:col-span-5 relative"
          >
            <div className="relative space-y-4">
              
              {/* Main Primary Image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative group">
                <img
                  src={aboutImg}
                  alt="Manju Aryan Educational & Welfare Society Campus & Initiatives"
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="bg-[#B91C1C] text-navy-950 font-extrabold text-[10px] uppercase px-2.5 py-1 rounded-md shadow inline-block mb-1">
                    Education & Social Welfare
                  </span>
                  <h4 className="font-serif font-bold text-lg leading-snug">
                    Transforming Lives Across Bokaro & Jharkhand
                  </h4>
                </div>
              </div>

              {/* Secondary Overlay Image & Floating Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden shadow-lg border-2 border-white relative h-36">
                  <img
                    src={rightImg}
                    alt="Healthcare & Social Camps"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-navy-950/40" />
                  <div className="absolute bottom-2 left-2 right-2 text-white text-[11px] font-semibold flex items-center gap-1.5">
                    <FaHeartbeat className="text-[#B91C1C] text-xs shrink-0" />
                    <span>Healthcare Missions</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#1E40AF] p-4 text-white flex flex-col justify-between shadow-lg border-2 border-white">
                  <div className="flex items-center justify-between">
                    <FaAward className="text-[#B91C1C] text-xl" />
                    <span className="text-[10px] bg-white/20 text-white font-bold px-2 py-0.5 rounded-full uppercase">
                      Est. 2007–08
                    </span>
                  </div>
                  <div>
                    <h5 className="font-extrabold text-xl sm:text-2xl text-[#B91C1C]">15+ Years</h5>
                    <p className="text-[11px] text-slate-300 font-medium">
                      Dedicated Community Service
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
