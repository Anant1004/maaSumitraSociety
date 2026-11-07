import Layout from "@/components/cn-college/Layout";
import { CollegeLink as Link } from "@/components/cn-college/CollegeContext";
import {
  GraduationCap,
  BookOpen,
  Award,
  Clock,
  CheckCircle,
} from "lucide-react";

const courseCategories = [
  {
    id: "science",
    icon: GraduationCap,
    title: "Science Stream",
    description:
      "The Science Stream is ideal for students aspiring to build careers in Engineering, Medical Sciences, Research, Technology, and other scientific fields. The curriculum focuses on developing analytical thinking, problem-solving abilities, and scientific knowledge.",
    subjects: [
      "English",
      "Physics",
      "Chemistry",
      "Biology",
      "Mathematics",
      "Computer Science",
      "Economics",
    ],
  },
  {
    id: "commerce",
    icon: BookOpen,
    title: "Commerce Stream",
    description:
      "The Commerce Stream provides students with a strong foundation in Business, Accounting, Finance, Entrepreneurship, and Economics. It prepares learners for careers in commerce, management, banking, and professional studies.",
    subjects: [
      "English",
      "Hindi",
      "Accountancy",
      "Business Studies",
      "Economics",
      "Entrepreneurship",
      "Information Technology",
      "Urdu",
    ],
  },
  {
    id: "arts",
    icon: Award,
    title: "Arts Stream",
    description:
      "The Arts Stream offers a broad understanding of Humanities and Social Sciences. It helps students develop critical thinking, communication skills, and a deeper understanding of society, culture, and human behavior.",
    subjects: [
      "English / Hindi",
      "Sanskrit",
      "Khortha",
      "Geography",
      "Geology",
      "Economics",
      "Political Science",
      "History",
      "Psychology",
      "Sociology",
      "Home Science",
      "Mathematics",
    ],
  },
];

export default function CoursesPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-64 bg-primary-gradient flex items-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
            Courses Offered (Intermediate XI & XII)
          </h1>

          <p className="text-primary-foreground/80 mt-2">
            Science • Commerce • Arts
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Academic Programs
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              Chhotanagpur Inter College, Dugda offers Intermediate
              education under the Jharkhand Academic Council (JAC),
              Ranchi. Students can choose from Science, Commerce,
              and Arts streams based on their academic interests and
              future career aspirations.
            </p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {courseCategories.map((cat) => (
              <div
                key={cat.id}
                className="bg-card border rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="p-6">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <cat.icon className="w-7 h-7 text-accent" />
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-bold text-foreground mb-3">
                    {cat.title}
                  </h2>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {cat.description}
                  </p>

                  {/* Subjects */}
                  <div className="mb-5">
                    <h3 className="font-semibold text-foreground mb-3">
                      Subjects Offered
                    </h3>

                    <div className="grid grid-cols-1 gap-2">
                      {cat.subjects.map((subject, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
                          {subject}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Course Details */}
                  <div className="border-t pt-4 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-accent" />
                      Duration: 2 Years (Class XI & XII)
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <GraduationCap className="w-4 h-4 text-accent" />
                      Eligibility: Passed Class X Examination
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-5">
                    <Link
                      to="/admission"
                      className="inline-flex items-center gap-2 text-accent font-medium hover:text-accent-dark transition-colors"
                    >
                      Apply for Admission →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Information */}
          <div className="mt-12 bg-card border rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Admission Information
            </h2>

            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="font-semibold text-lg mb-2">
                  Eligibility
                </h3>
                <p className="text-muted-foreground text-sm">
                  Students who have successfully passed the
                  Class X Examination from a recognized board.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">
                  Affiliation
                </h3>
                <p className="text-muted-foreground text-sm">
                  Affiliated to Jharkhand Academic Council (JAC),
                  Ranchi, Jharkhand.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">
                  Duration
                </h3>
                <p className="text-muted-foreground text-sm">
                  Two-year Intermediate Program
                  covering Class XI and XII.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}