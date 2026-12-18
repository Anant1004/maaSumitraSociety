import Layout from "@/components/cn-college/Layout";
import { useParams } from "react-router-dom";
import { CollegeLink as Link } from "@/components/cn-college/CollegeContext";
import { MapPin, Phone, Mail, Users, BookOpen, Building } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import campusAbout from "@/assets/campus-about.jpg";

const campusData: Record<string, { name: string; location: string; students: string; courses: string; established: string; phone: string; email: string; image: string; desc: string }> = {
  main: { name: "Main Campus", location: "123 University Avenue, Academic City", students: "12,000+", courses: "80+", established: "1985", phone: "+1 (800) 123-4567", email: "main@globaluniversity.edu", image: hero1, desc: "The flagship campus housing the central administration, research centers, and core academic departments." },
  north: { name: "North Campus", location: "456 Scholar Road, North District", students: "5,000+", courses: "40+", established: "2005", phone: "+1 (800) 234-5678", email: "north@globaluniversity.edu", image: campusAbout, desc: "Specializing in engineering, technology, and applied sciences with modern research facilities." },
  south: { name: "South Campus", location: "789 Knowledge Park, South City", students: "4,500+", courses: "35+", established: "2010", phone: "+1 (800) 345-6789", email: "south@globaluniversity.edu", image: hero1, desc: "Focused on healthcare, pharmacy, and life sciences with teaching hospital affiliation." },
  city: { name: "City Campus", location: "101 Metro Center, Downtown", students: "3,500+", courses: "25+", established: "2015", phone: "+1 (800) 456-7890", email: "city@globaluniversity.edu", image: campusAbout, desc: "Urban campus offering business, law, and humanities programs with industry partnerships." },
};

export default function CampusPage() {
  const { slug } = useParams<{ slug: string }>();
  const campus = slug ? campusData[slug] : null;

  if (!campus) {
    return (
      <Layout>
        <section className="relative h-64 bg-primary-gradient flex items-center">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">Our Campuses</h1>
          </div>
        </section>
        <section className="section-padding">
          <div className="container mx-auto">
            <h2 className="section-title-center">Explore Our Campuses</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
              {Object.entries(campusData).map(([key, c]) => (
                <Link key={key} to={`/campuses/${key}`} className="group bg-card rounded-lg border shadow-sm overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                  <img src={c.image} alt={c.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground">{c.name}</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" /> {c.location}</p>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{c.desc}</p>
                    <span className="text-sm font-medium text-accent mt-3 inline-block">Explore →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="relative h-72 overflow-hidden">
        <img src={campus.image} alt={campus.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70 flex items-center">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">{campus.name}</h1>
            <p className="text-primary-foreground/80 mt-2 flex items-center gap-2"><MapPin className="w-4 h-4" /> {campus.location}</p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { icon: Users, value: campus.students, label: "Students" },
              { icon: BookOpen, value: campus.courses, label: "Courses" },
              { icon: Building, value: campus.established, label: "Established" },
              { icon: Phone, value: campus.phone, label: "Contact" },
            ].map((s, i) => (
              <div key={i} className="bg-muted rounded-lg p-5 text-center">
                <s.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                <div className="font-bold text-lg text-foreground">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="max-w-3xl">
            <h2 className="section-title">Campus Overview</h2>
            <p className="text-muted-foreground leading-relaxed mb-4 text-justify">{campus.desc}</p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-justify">
              This campus features state-of-the-art infrastructure including smart classrooms, research laboratories, a comprehensive library, sports facilities, and comfortable hostel accommodations. Our dedicated faculty members ensure a rich learning experience for every student.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> {campus.email}</span>
              <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> {campus.phone}</span>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
