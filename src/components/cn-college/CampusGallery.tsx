import { CollegeLink as Link } from "./CollegeContext";
import { Camera, ArrowRight } from "lucide-react";

// Import all college asset images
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

const galleryItems = [
  { src: collegeView1, label: "College View", category: "Campus", span: "row-span-2" },
  { src: principalInauguration, label: "Principal Inauguration", category: "Events" },
  { src: awardDistribution, label: "Award Distribution", category: "Events" },
  { src: badmintonSports, label: "Badminton", category: "Sports" },
  { src: collegeView2, label: "Campus Overview", category: "Campus", span: "col-span-2" },
  { src: awardsPrincipal, label: "Awards Ceremony", category: "Events" },
  { src: chairSports, label: "Sports Activity", category: "Sports" },
  { src: everyoneCampaign, label: "Community Campaign", category: "Events" },
  { src: treePlanting, label: "Tree Planting Drive", category: "Campaign" },
  { src: runningSports, label: "Running Event", category: "Sports" },
  { src: principalStudents, label: "Principal with Students", category: "Events" },
  { src: awardsDistribution2, label: "Awards Distribution", category: "Events" },
  { src: maaSumrita, label: "Maa Sumirta", category: "Culture" },
  { src: treePlanting2, label: "Green Campaign", category: "Campaign" },
  { src: volleyballSports, label: "Volleyball", category: "Sports" },
  { src: treePlanting3, label: "Plantation Drive", category: "Campaign" },
];

const categories = ["All", "Campus", "Events", "Sports", "Campaign", "Culture"];

export default function CampusGallery() {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Camera className="w-5 h-5 text-accent" />
              <span className="text-sm font-semibold text-accent uppercase tracking-widest">Photo Gallery</span>
            </div>
            <h2 className="section-title mb-0">Life at CN Inter College</h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded text-sm font-semibold hover:bg-accent-dark transition-all hover:scale-105 active:scale-95 shadow"
          >
            View Full Gallery <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Badges */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <span
              key={cat}
              className="px-4 py-1.5 rounded-full text-xs font-bold border border-accent/30 text-accent bg-accent/5 hover:bg-accent hover:text-white transition-all cursor-pointer"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Main Gallery — responsive masonry-like grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[180px]">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-lg shadow-md cursor-pointer ${item.span ?? ""}`}
            >
              <img
                src={item.src}
                alt={item.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-accent mb-0.5">
                  {item.category}
                </span>
                <span className="text-white text-sm font-semibold leading-tight">{item.label}</span>
              </div>
              {/* Category badge (always visible) */}
              <div className="absolute top-2 left-2 bg-accent text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wide shadow">
                {item.category}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-10 text-center">
          <p className="text-muted-foreground text-sm mb-4">Capturing every milestone, every memory at CN Inter College</p>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent-dark transition-colors text-sm"
          >
            Browse all photos <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
