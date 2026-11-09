import Layout from "@/components/cn-college/Layout";
import { Calendar, BookOpen, Search, Users, Award, FileText, GraduationCap } from "lucide-react";

export default function AcademicsPage() {
  return (
    <Layout>
      <section className="relative h-64 bg-primary-gradient flex items-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">Academics</h1>
          <p className="text-primary-foreground/80 mt-2">Home / Academics</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Calendar, title: "Academic Calendar", desc: "Stay updated with semester schedules, examination dates, and academic events." },
              { icon: FileText, title: "Examination", desc: "Information on examination schedules, hall tickets, results, and revaluation." },
              { icon: Search, title: "Research", desc: "Explore our research initiatives, publications, funded projects, and innovation labs." },
              { icon: Users, title: "Faculty Directory", desc: "Browse our distinguished faculty members across departments and campuses." },
              { icon: GraduationCap, title: "Student Resources", desc: "Access study materials, e-library, previous papers, and academic support." },
              { icon: Award, title: "Achievements", desc: "Celebrating academic achievements, rankings, and recognition of our university." },
            ].map((item, i) => (
              <div key={i} className="bg-card border rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
