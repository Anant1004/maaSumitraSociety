import { CollegeLink as Link } from "./CollegeContext";
import facilityClassroom from "@/assets/facility-classroom.jpg";
import facilityLab from "@/assets/facility-lab.jpg";
import facilitySports from "@/assets/facility-sports.jpg";
import heroLibrary from "@/assets/hero-3.jpg";
import badmintonSports from "@/assets/cn-collegeAsset/Badmintion_sports.jpeg";
import runningSports from "@/assets/cn-collegeAsset/running-sports.jpeg";
import { Monitor, FlaskConical, Trophy, BookOpen, Building, Bus } from "lucide-react";

const facilities = [
  { image: facilityClassroom, icon: Monitor, title: "Smart Classrooms", features: ["Interactive whiteboards", "Audio-visual equipment", "Wi-Fi enabled"] },
  { image: heroLibrary, icon: BookOpen, title: "Library", features: ["50,000+ books", "Digital repository", "Reading rooms"] },
  { image: facilityLab, icon: FlaskConical, title: "Laboratories", features: ["Modern equipment", "Research facilities", "Industry-standard tools"] },
  { image: badmintonSports, icon: Trophy, title: "Sports Complex", features: ["Indoor & outdoor", "Gymnasium", "Professional coaching"] },
  { image: runningSports, icon: Bus, title: "Transport", features: ["50+ routes", "GPS tracking", "AC & Non-AC fleet"] },
];

export default function FacilitiesSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <h2 className="section-title-center">Infrastructure & Facilities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {facilities.map((f, i) => (
            <div key={i} className="group bg-card rounded-lg border shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="relative h-44 overflow-hidden">
                <img src={f.image} alt={f.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                  <f.icon className="w-5 h-5 text-accent-foreground" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg text-foreground mb-2">{f.title}</h3>
                <ul className="space-y-1 mb-3">
                  {f.features.map((feat, j) => (
                    <li key={j} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" /> {feat}
                    </li>
                  ))}
                </ul>
                <Link to="/facilities" className="text-sm font-medium text-accent hover:text-accent-dark transition-colors">
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
