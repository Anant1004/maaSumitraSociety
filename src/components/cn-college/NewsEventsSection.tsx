import { CollegeLink as Link } from "./CollegeContext";
import { Calendar } from "lucide-react";
import awardDistribution from "@/assets/cn-collegeAsset/award-distribution.jpeg";
import principalInauguration from "@/assets/cn-collegeAsset/Principal_Inaguration.jpeg";
import everyoneCampaign from "@/assets/cn-collegeAsset/everyone-campagn.jpeg";
import principalStudents from "@/assets/cn-collegeAsset/principal_students.jpeg";

const events = [
  { image: awardDistribution, date: "Mar 15, 2026", title: "Annual Award Distribution Ceremony 2026", desc: "Celebrating the achievements of our students with distinguished guests, faculty and proud families." },
  { image: principalInauguration, date: "Mar 10, 2026", title: "Principal's Inauguration & Special Address", desc: "Our principal delivered an inspiring address to faculty and students at the annual inauguration ceremony." },
  { image: everyoneCampaign, date: "Mar 05, 2026", title: "Community Outreach & Awareness Campaign", desc: "Students and faculty came together for a meaningful community engagement initiative across the region." },
  { image: principalStudents, date: "Feb 28, 2026", title: "Principal Meets Achievers - Felicitation 2026", desc: "Top-performing students were felicitated by the principal in a special recognition ceremony." },
];

export default function NewsEventsSection() {
  return (
    <section className="section-padding bg-muted">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="section-title mb-0">News & Events</h2>
          <Link to="/news" className="text-sm font-medium text-accent hover:text-accent-dark transition-colors hidden md:inline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((e, i) => (
            <div key={i} className="group bg-card rounded-lg border shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="relative h-44 overflow-hidden">
                <img src={e.image} alt={e.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1 rounded text-xs font-semibold">
                  <Calendar className="w-3 h-3" /> {e.date}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2 leading-snug">{e.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{e.desc}</p>
                <Link to="/news" className="text-sm font-medium text-accent hover:text-accent-dark transition-colors">
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-6 md:hidden">
          <Link to="/news" className="text-sm font-medium text-accent hover:text-accent-dark transition-colors">View All Events →</Link>
        </div>
      </div>
    </section>
  );
}
