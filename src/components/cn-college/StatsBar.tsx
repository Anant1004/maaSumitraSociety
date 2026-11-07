import { Users, BookOpen, Building, Award } from "lucide-react";

const stats = [
  { icon: Users, value: "25,000+", label: "Students" },
  { icon: BookOpen, value: "150+", label: "Courses" },
  { icon: Building, value: "8", label: "Campuses" },
  { icon: Award, value: "A+", label: "NAAC Grade" },
];

export default function StatsBar() {
  return (
    <section className="bg-primary-gradient py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center text-primary-foreground">
              <s.icon className="w-8 h-8 mx-auto mb-2 text-accent" />
              <div className="text-3xl md:text-4xl font-bold">{s.value}</div>
              <div className="text-sm opacity-80 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
