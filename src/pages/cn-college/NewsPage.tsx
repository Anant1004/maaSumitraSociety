import Layout from "@/components/cn-college/Layout";
import NewsEventsSection from "@/components/cn-college/NewsEventsSection";
import { Calendar } from "lucide-react";

const allNews = [
  { date: "Mar 15, 2026", title: "Annual Convocation Ceremony 2026", desc: "Celebrating the achievements of our graduating class with distinguished guests and alumni." },
  { date: "Mar 10, 2026", title: "International Science Conference", desc: "Three-day conference featuring researchers from 20+ countries." },
  { date: "Mar 05, 2026", title: "National Level Hackathon", desc: "48-hour coding challenge with industry mentors and prizes worth $10,000." },
  { date: "Feb 28, 2026", title: "Cultural Festival - Spectrum 2026", desc: "Annual cultural extravaganza featuring music, dance, drama, and art." },
  { date: "Feb 20, 2026", title: "Guest Lecture: Future of AI in Education", desc: "Industry expert shares insights on AI-driven learning platforms." },
  { date: "Feb 15, 2026", title: "Sports Day Results Announced", desc: "Outstanding performances by students across track, field, and team sports." },
];

export default function NewsPage() {
  return (
    <Layout>
      <section className="relative h-64 bg-primary-gradient flex items-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">News & Events</h1>
          <p className="text-primary-foreground/80 mt-2">Home / News & Events</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-4xl">
          <h2 className="section-title-center">Latest Updates</h2>
          <div className="space-y-4 mt-4">
            {allNews.map((n, i) => (
              <div key={i} className="bg-card border rounded-lg p-5 hover:shadow-md transition-all flex items-start gap-4">
                <div className="shrink-0 bg-accent text-accent-foreground px-3 py-2 rounded text-center min-w-[70px]">
                  <Calendar className="w-4 h-4 mx-auto mb-1" />
                  <div className="text-xs font-semibold">{n.date}</div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{n.title}</h3>
                  <p className="text-sm text-muted-foreground">{n.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
