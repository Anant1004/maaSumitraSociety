import Layout from "@/components/cn-college/Layout";
import { Eye, Target } from "lucide-react";
import campusImg from "@/assets/campus-about.jpg";
import principalImg from "@/assets/hero-1.jpg";
const leaders = [
  { name: "Dr. Rajesh Kumar", role: "Vice Chancellor", desc: "Ph.D from MIT, 30+ years in academia" },
  { name: "Prof. Sarah Mitchell", role: "Pro Vice Chancellor", desc: "Expert in Educational Policy & Governance" },
  { name: "Dr. Amit Patel", role: "Registrar", desc: "15+ years of administrative excellence" },
  { name: "Prof. Linda Chen", role: "Dean of Sciences", desc: "Published researcher with 100+ papers" },
];

export default function AboutPage() {
  return (
    <Layout>
      {/* About College */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <img
                src={campusImg}
                alt="College Campus"
                className="rounded-xl shadow-lg w-full h-[500px] object-cover"
              />
            </div>

            <div className="text-justify">
              <h2 className="section-title text-left">About the College</h2>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Chhotanagpur Inter College, Dugda is a distinguished educational
                institution dedicated to providing quality education and holistic
                development to students at the Intermediate level. Located in Dugda,
                Bokaro, Jharkhand, the college has emerged as a center of academic
                excellence, discipline, and value-based education.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                The college was established on <strong>16 July 2006</strong> by
                renowned educationist <strong>Prof. Kamlesh Thakur</strong>.
                The institution stands today as a living example of his vision,
                dedication, and tireless efforts toward the advancement of
                education in the region.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                The institution is permanently recognized by the
                <strong> Jharkhand Academic Council (JAC)</strong> and the
                Government of Jharkhand, ensuring adherence to academic
                standards and educational guidelines.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                The college offers Science, Commerce, and Arts streams at the
                Intermediate level (Classes XI & XII) and actively promotes
                co-curricular activities, sports, cultural programs, and social
                awareness initiatives for the all-round development of students.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <div className="bg-card border rounded-xl p-8">
            <h2 className="section-title-center">
              Founder of the Institution
            </h2>

            <p className="text-muted-foreground text-center max-w-4xl mx-auto leading-relaxed">
              The honor of being the Founder of Chhotanagpur Inter College
              proudly belongs to <strong>Prof. Kamlesh Thakur</strong>.
              Through his determination, vision, and commitment to educational
              development, he established this institution to provide quality
              educational opportunities to students of the region.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-8 h-8 text-accent" />
                <h2 className="text-2xl font-bold">Vision</h2>
              </div>

              <p className="text-muted-foreground leading-relaxed text-justify">
                The vision of Chhotanagpur Inter College, Dugda is to become a
                leading center of quality education that promotes academic
                excellence, ethical values, and social responsibility among
                students.
              </p>

              <p className="text-muted-foreground leading-relaxed mt-4 text-justify">
                The college aims to empower young minds with knowledge,
                skills, and character so that they can confidently face
                the challenges of the modern world and contribute
                positively to society and the nation.
              </p>
            </div>

            <div className="bg-card border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-8 h-8 text-accent" />
                <h2 className="text-2xl font-bold">Mission</h2>
              </div>

              <ul className="space-y-3 text-muted-foreground">
                <li>• Provide quality education in Science, Commerce and Arts.</li>
                <li>• Ensure educational opportunities for students deprived of higher education.</li>
                <li>• Promote discipline, moral values and social responsibility.</li>
                <li>• Encourage critical thinking, creativity and academic excellence.</li>
                <li>• Develop leadership qualities and confidence.</li>
                <li>• Prepare students for higher education and competitive examinations.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <div className="bg-card border rounded-xl p-8">
            <h2 className="section-title-center">
              Message from the Principal
            </h2>

            <div className="grid lg:grid-cols-3 gap-8 mt-8">
              <div className="text-center">
                <img
                  src={principalImg}
                  alt="Principal"
                  className="w-64 h-64 rounded-xl object-cover mx-auto shadow-lg"
                />

                <h3 className="font-bold text-xl mt-4">
                  Dr. Kamlesh Thakur
                </h3>

                <p className="text-accent font-medium">
                  Principal
                </p>
              </div>

              <div className="lg:col-span-2 text-justify">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  It gives me immense pleasure to present the prospectus of
                  Chhotanagpur Inter College, Dugda, Bokaro, an institution
                  dedicated to providing quality education and nurturing the
                  aspirations of young minds.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  Since its establishment on 16 July 2006, the college has
                  been striving to create an academic environment that
                  promotes excellence in education, discipline, and
                  character building.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  Today nearly <strong>2200 students</strong> are pursuing
                  their studies in the institution. Many alumni have achieved
                  success in various fields and are serving the nation with
                  dedication and integrity.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  At Chhotanagpur Inter College, we believe that education
                  is the key to progress and empowerment. Our mission is to
                  provide a supportive and dynamic learning environment where
                  students can grow into responsible citizens and future
                  leaders.
                </p>

                <p className="font-semibold">
                  I extend my best wishes to all students and warmly welcome
                  them to be a part of this institution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-padding">
        <div className="container mx-auto">
          <h2 className="section-title-center">
            College Highlights
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            <div className="bg-card border rounded-xl p-6 text-center">
              <h3 className="text-3xl font-bold text-accent">2006</h3>
              <p>Established</p>
            </div>

            <div className="bg-card border rounded-xl p-6 text-center">
              <h3 className="text-3xl font-bold text-accent">2200+</h3>
              <p>Students</p>
            </div>

            <div className="bg-card border rounded-xl p-6 text-center">
              <h3 className="text-3xl font-bold text-accent">3</h3>
              <p>Academic Streams</p>
            </div>

            <div className="bg-card border rounded-xl p-6 text-center">
              <h3 className="text-3xl font-bold text-accent">JAC</h3>
              <p>Recognized Institution</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
