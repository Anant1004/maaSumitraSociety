import { CollegeLink as Link } from "./CollegeContext";
import { Download, Bell } from "lucide-react";
import campusAbout from "@/assets/campus-about.jpg";
import collegeView from "@/assets/cn-collegeAsset/CN-college-view.jpeg";

const notices = [
  { day: "25", month: "Feb", year: "2026", title: "Admission Open for Academic Year 2026-27", hasDownload: true },
  { day: "22", month: "Feb", year: "2026", title: "Last Date for Submission of Examination Forms", hasDownload: false },
  { day: "18", month: "Feb", year: "2026", title: "Workshop on Artificial Intelligence & Machine Learning", hasDownload: true },
  { day: "15", month: "Feb", year: "2026", title: "NAAC Peer Team Visit Schedule Announced", hasDownload: true },
  { day: "12", month: "Feb", year: "2026", title: "Annual Sports Meet 2026 - Registration Open", hasDownload: false },
  { day: "08", month: "Feb", year: "2026", title: "Faculty Development Program on Research Methodology", hasDownload: true },
  { day: "05", month: "Feb", year: "2026", title: "Scholarship Applications for Merit Students", hasDownload: true },
];

export default function NoticeBoard() {
  return (
    <section className="section-padding bg-muted">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* About University */}
          <div className="lg:col-span-3">
            <h2 className="section-title">About Our University</h2>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col gap-3 shrink-0">
                <img
                  src={campusAbout}
                  alt="Campus"
                  className="w-full md:w-64 h-36 object-cover rounded-lg shadow-md"
                />
                <img
                  src={collegeView}
                  alt="CN College View"
                  className="w-full md:w-64 h-28 object-cover rounded-lg shadow-md"
                />
              </div>
              <div className="text-justify">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  C.N. Inter College is a premier institution of higher education committed to academic excellence, research innovation, and holistic development. With multiple campuses across the country, we provide world-class education to over 25,000 students.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Our institution is NAAC 'A+' accredited with a vision to nurture future leaders through cutting-edge curriculum, experienced faculty, and state-of-the-art infrastructure.
                </p>
                <Link to="/about" className="inline-block bg-accent text-accent-foreground px-5 py-2.5 rounded text-sm font-semibold hover:bg-accent-dark transition-colors">
                  Read More →
                </Link>
              </div>
            </div>
          </div>

          {/* Notice Board */}
          <div className="lg:col-span-2">
            <h2 className="section-title flex items-center gap-2">
              <Bell className="w-6 h-6 text-accent" /> Notices
            </h2>
            <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
              <div className="max-h-[340px] overflow-y-auto divide-y">
                {notices.map((n, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 hover:bg-muted/50 transition-colors">
                    <div className="shrink-0 w-14 text-center bg-accent text-accent-foreground rounded overflow-hidden">
                      <div className="text-lg font-bold leading-tight pt-1">{n.day}</div>
                      <div className="text-[10px] uppercase pb-1">{n.month} {n.year}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link to="#" className="text-sm font-medium text-foreground hover:text-accent transition-colors line-clamp-2 leading-snug">
                        {n.title}
                      </Link>
                    </div>
                    {n.hasDownload && (
                      <button className="shrink-0 text-accent hover:text-accent-dark transition-colors" aria-label="Download">
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <div className="p-3 border-t bg-muted/30">
                <Link to="/news" className="text-sm font-medium text-accent hover:text-accent-dark transition-colors">
                  View All Notices →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
