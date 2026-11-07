import Layout from "@/components/cn-college/Layout";
import { User, Bell, FileText, Award, Shield } from "lucide-react";
import { CollegeLink as Link } from "@/components/cn-college/CollegeContext";

export default function StudentsPage() {
  return (
    <Layout>
      <section className="relative h-64 bg-primary-gradient flex items-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">Students</h1>
          <p className="text-primary-foreground/80 mt-2">Home / Students</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: User, title: "Student Login", desc: "Access your student portal for attendance, grades, and course management.", cta: "Login" },
              { icon: Bell, title: "Notices", desc: "Stay updated with the latest announcements, circulars, and notifications.", cta: "View Notices" },
              { icon: FileText, title: "Results", desc: "Check your semester examination results and download mark sheets.", cta: "Check Results" },
              { icon: Award, title: "Scholarships", desc: "Explore scholarship opportunities for meritorious and economically weaker students.", cta: "Apply" },
              { icon: Shield, title: "Anti-Ragging", desc: "Zero tolerance policy. Report incidents confidentially through our helpline.", cta: "Report" },
              { icon: FileText, title: "Downloads", desc: "Download forms, syllabi, previous question papers, and circulars.", cta: "Download" },
            ].map((item, i) => (
              <div key={i} className="bg-card border rounded-lg p-6 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.desc}</p>
                <Link to="#" className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded text-sm font-medium hover:bg-accent-dark transition-colors">
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
