import { CollegeLink as Link } from "./CollegeContext";
import { GraduationCap, BookOpen, Award } from "lucide-react";

const courses = [
  {
    icon: GraduationCap,
    title: "Science Stream (XI & XII)",
    desc: "A comprehensive science curriculum designed for students aspiring to pursue careers in Engineering, Medical Sciences, Research, and Technology. Subjects include Physics, Chemistry, Biology, Mathematics, Computer Science, Economics, and English.",
    link: "/courses#science",
  },
  {
    icon: BookOpen,
    title: "Commerce Stream (XI & XII)",
    desc: "Develop strong foundations in Business, Finance, Accounting, and Entrepreneurship. The stream includes Accountancy, Business Studies, Economics, Entrepreneurship, Information Technology, English, Hindi, and Urdu.",
    link: "/courses#commerce",
  },
  {
    icon: Award,
    title: "Arts Stream (XI & XII)",
    desc: "A diverse stream focused on Humanities and Social Sciences. Students can study History, Political Science, Psychology, Sociology, Geography, Home Science, Sanskrit, Khortha, Economics, Mathematics, and languages.",
    link: "/courses#arts",
  },
];

export default function CoursesSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <h2 className="section-title-center">
            Courses Offered (Intermediate XI & XII)
          </h2>

          <p className="text-muted-foreground max-w-3xl mx-auto mt-3">
            Chhotanagpur Inter College, Dugda offers Intermediate education
            under the Jharkhand Academic Council (JAC) in three major streams:
            Science, Commerce, and Arts. Our curriculum is designed to prepare
            students for higher education, competitive examinations, and future
            professional success.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {courses.map((c, i) => (
            <div
              key={i}
              className="group bg-card rounded-lg border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                  <c.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>

                <h3 className="font-semibold text-lg text-foreground mb-3">
                  {c.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {c.desc}
                </p>

                <Link
                  to={c.link}
                  className="text-sm font-medium text-accent hover:text-accent-dark transition-colors inline-flex items-center gap-1"
                >
                  View Subjects →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Highlights */}
        <div className="mt-12 bg-primary/5 border rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4 text-center">
            Why Choose Our Academic Programs?
          </h3>

          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div>
              <h4 className="font-bold text-accent text-2xl">30+</h4>
              <p className="text-sm text-muted-foreground">
                Years of Educational Excellence
              </p>
            </div>

            <div>
              <h4 className="font-bold text-accent text-2xl">3</h4>
              <p className="text-sm text-muted-foreground">
                Academic Streams
              </p>
            </div>

            <div>
              <h4 className="font-bold text-accent text-2xl">15K+</h4>
              <p className="text-sm text-muted-foreground">
                Successful Alumni
              </p>
            </div>

            <div>
              <h4 className="font-bold text-accent text-2xl">100%</h4>
              <p className="text-sm text-muted-foreground">
                Student-Centered Learning
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}