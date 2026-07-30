import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { FaQuoteLeft, FaStar, FaComments } from 'react-icons/fa';
import { TESTIMONIALS } from '../../constants/societyData';
import { fadeUp } from '../../animations/variants';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-[#F8FAFC] text-[#111827] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-extrabold bg-[#1E40AF]/10 text-[#1E40AF] border border-[#1E40AF]/20 uppercase tracking-wider">
              <FaComments /> <span>Student & Community Voices</span>
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0F172A] tracking-tight leading-tight"
          >
            Stories of <span className="text-gradient-blue">Impact</span>
          </motion.h2>

          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-base text-slate-600 font-sans"
          >
            Hear from our gold medalist alumni, parents, and self-help group beneficiaries.
          </motion.p>
        </div>

        {/* Swiper Slider */}
        <div className="pb-12">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="!pb-14"
          >
            {TESTIMONIALS.map((item) => (
              <SwiperSlide key={item.id} className="h-auto">
                <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-xl flex flex-col justify-between h-full hover:shadow-2xl transition-all duration-300">
                  <div className="space-y-4">
                    {/* Rating & Quote Icon */}
                    <div className="flex items-center justify-between">
                      <div className="flex text-[#F59E0B] space-x-1">
                        {[...Array(item.rating)].map((_, i) => (
                          <FaStar key={i} className="text-sm" />
                        ))}
                      </div>
                      <FaQuoteLeft className="text-3xl text-[#1E40AF]/20" />
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed italic">
                      "{item.quote}"
                    </p>
                  </div>

                  {/* Profile */}
                  <div className="flex items-center space-x-4 pt-6 mt-6 border-t border-slate-100">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#1E40AF]"
                    />
                    <div>
                      <h4 className="font-heading font-extrabold text-base text-[#0F172A]">
                        {item.name}
                      </h4>
                      <p className="text-xs font-semibold text-[#1E40AF]">
                        {item.role}
                      </p>
                      <span className="text-[10px] text-slate-400 block">
                        {item.institution}
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}
