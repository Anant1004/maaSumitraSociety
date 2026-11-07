import Layout from "@/components/cn-college/Layout";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

// Existing facility/hero images
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import facilityClassroom from "@/assets/facility-classroom.jpg";
import facilityLab from "@/assets/facility-lab.jpg";
import facilitySports from "@/assets/facility-sports.jpg";
import campusAbout from "@/assets/campus-about.jpg";

// Real college asset images
import collegeView1 from "@/assets/cn-collegeAsset/CN-college-view.jpeg";
import collegeView2 from "@/assets/cn-collegeAsset/CN_COLLEGE_view.jpeg";
import principalInauguration from "@/assets/cn-collegeAsset/Principal_Inaguration.jpeg";
import awardDistribution from "@/assets/cn-collegeAsset/award-distribution.jpeg";
import awardsDistribution2 from "@/assets/cn-collegeAsset/awards-discribution.jpeg";
import awardsPrincipal from "@/assets/cn-collegeAsset/awards_principal.jpeg";
import badmintonSports from "@/assets/cn-collegeAsset/Badmintion_sports.jpeg";
import chairSports from "@/assets/cn-collegeAsset/chair_sports.jpeg";
import runningSports from "@/assets/cn-collegeAsset/running-sports.jpeg";
import volleyballSports from "@/assets/cn-collegeAsset/volley-ballsports.jpeg";
import everyoneCampaign from "@/assets/cn-collegeAsset/everyone-campagn.jpeg";
import treePlanting from "@/assets/cn-collegeAsset/tree_planting-campaign.jpeg";
import treePlanting2 from "@/assets/cn-collegeAsset/tree_planting-campaign-2.jpeg";
import treePlanting3 from "@/assets/cn-collegeAsset/tree_planting-campaign1.jpeg";
import principalStudents from "@/assets/cn-collegeAsset/principal_students.jpeg";
import maaSumrita from "@/assets/cn-collegeAsset/Maa_Sumirta_image.jpeg";
import fullLogo from "@/assets/cn-collegeAsset/full_logo.jpeg";

const images = [
  // Campus
  { src: collegeView1, category: "Campus", title: "CN College Front View" },
  { src: collegeView2, category: "Campus", title: "Campus Overview" },
  { src: campusAbout, category: "Campus", title: "Main Campus Building" },
  { src: hero1, category: "Campus", title: "Campus Aerial View" },
  { src: fullLogo, category: "Campus", title: "College Emblem" },

  // Facilities
  { src: facilityClassroom, category: "Facilities", title: "Smart Classroom" },
  { src: facilityLab, category: "Facilities", title: "Science Laboratory" },
  { src: facilitySports, category: "Facilities", title: "Sports Ground" },
  { src: hero3, category: "Facilities", title: "Central Library" },

  // Events
  { src: principalInauguration, category: "Events", title: "Principal's Inauguration Ceremony" },
  { src: awardDistribution, category: "Events", title: "Award Distribution Ceremony" },
  { src: awardsDistribution2, category: "Events", title: "Awards Distribution" },
  { src: awardsPrincipal, category: "Events", title: "Principal Distributing Awards" },
  { src: principalStudents, category: "Events", title: "Principal with Achievers" },
  { src: maaSumrita, category: "Events", title: "Maa Sumirta Cultural Program" },
  { src: hero2, category: "Events", title: "Annual Convocation 2026" },

  // Sports
  { src: badmintonSports, category: "Sports", title: "Badminton Tournament" },
  { src: chairSports, category: "Sports", title: "Sports Activity" },
  { src: runningSports, category: "Sports", title: "Athletics - Running Event" },
  { src: volleyballSports, category: "Sports", title: "Volleyball Match" },

  // Campaigns
  { src: everyoneCampaign, category: "Campaigns", title: "Community Awareness Campaign" },
  { src: treePlanting, category: "Campaigns", title: "Tree Plantation Drive" },
  { src: treePlanting2, category: "Campaigns", title: "Green Campus Campaign" },
  { src: treePlanting3, category: "Campaigns", title: "Plantation Initiative" },
];

const categories = ["All", "Campus", "Facilities", "Events", "Sports", "Campaigns"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "All" ? images : images.filter(i => i.category === filter);

  const openLightbox = (i: number) => setLightbox(i);
  const closeLightbox = () => setLightbox(null);
  const prevImg = () => setLightbox(l => l !== null ? (l - 1 + filtered.length) % filtered.length : null);
  const nextImg = () => setLightbox(l => l !== null ? (l + 1) % filtered.length : null);

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative h-64 bg-primary-gradient flex items-center overflow-hidden">
        <img
          src={collegeView1}
          alt="Gallery Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">Photo Gallery</h1>
          <p className="text-primary-foreground/70 mt-2 text-sm">Home / Gallery</p>
          <p className="text-primary-foreground/60 mt-1 text-xs">{images.length} photos from campus life, events, sports & campaigns</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === c
                    ? "bg-accent text-white shadow-md scale-105"
                    : "bg-muted text-muted-foreground hover:bg-accent/10 hover:text-accent border border-transparent hover:border-accent/30"
                }`}
              >
                {c}
                <span className="ml-1.5 text-[10px] opacity-70">
                  ({c === "All" ? images.length : images.filter(i => i.category === c).length})
                </span>
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((img, i) => (
              <div
                key={`${filter}-${i}`}
                className="group relative cursor-pointer rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 aspect-[4/3]"
                onClick={() => openLightbox(i)}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Category tag */}
                <div className="absolute top-2 left-2 bg-accent text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wide shadow">
                  {img.category}
                </div>
                {/* Zoom icon */}
                <div className="absolute top-2 right-2 w-7 h-7 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5 text-white" />
                </div>
                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white text-xs font-semibold leading-tight">{img.title}</p>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">No images found in this category.</div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors z-10"
            onClick={closeLightbox}
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); prevImg(); }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image */}
          <div className="relative flex flex-col items-center gap-3" onClick={e => e.stopPropagation()}>
            <img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].title}
              className="max-w-[90vw] max-h-[80vh] rounded-lg shadow-2xl object-contain"
            />
            <div className="text-center">
              <p className="text-white font-semibold">{filtered[lightbox].title}</p>
              <span className="text-xs text-accent font-bold uppercase tracking-wider">{filtered[lightbox].category}</span>
              <p className="text-white/40 text-xs mt-0.5">{lightbox + 1} / {filtered.length}</p>
            </div>
          </div>

          {/* Next Button */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); nextImg(); }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </Layout>
  );
}
