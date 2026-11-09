import Layout from "@/components/cn-college/Layout";
import { motion } from "framer-motion";
import biologyLeadImg from "@/assets/baljeet.png";
import economicsLeadImg from "@/assets/bablu.png";
import englishLeadImg from "@/assets/kirti.png";
import physicsLeadImg from "@/assets/KK.jpg";
import chemistryLeadImg from "@/assets/Ops.png";
import PrincipalSir from "@/assets/principal sir.jpg";
import historyLeadImg from "@/assets/priyanka.jpeg";
import polscienceLeadImg from "@/assets/Pwn.jpg";
import commerceLeadImg from "@/assets/rakhi.jpeg";
import compscienceLeadImg from "@/assets/Pwn.jpg";
import rakhi from '@/assets/rakhi.jpeg'
import rks from '@/assets/Rks.jpg'
import roy from '@/assets/roy.jpeg'
import subhash from '@/assets/subhash.jpeg'
import surendar from '@/assets/surendra.png'
import tara from '@/assets/tara.png'
import vivek from '@/assets/VIVE.jpeg'


interface Profile {
  name: string;
  role: string;
  qualification: string;
  image: string;
}

const profiles: Profile[] = [
  {
    name: "Prof. Kamlesh Thakur",
    role: "Principal Sir",
    qualification: "Ph.D. in Applied Mathematics",
    image: PrincipalSir,
  },
  {
    name : "Mrs. Shadab Trannum",
    role : "Vice Principal Dept. of Political Science",
    qualification: "M.Sc., Ph.D. in AI & ML",
    image: vivek,
  },
  {
    name: "Mrs. Baljit Kour",
    role: "Lecturer Dept. of English",
    qualification: "M.Sc., PhD in Genetics",
    image: biologyLeadImg,
  },
  {
    name: "Dr. Meera Iyer",
    role: "Economics Department",
    qualification: "Ph.D. London School of Economics",
    image: economicsLeadImg,
  },
  {
    name: "Mrs. Kirti Chaturvedi",
    role: "Lecturer Dept. of Hndi",
    qualification: "M.A., M.Phil. University of Delhi",
    image: englishLeadImg,
  },
  {
    name: "Mr. Kundan Kumar Sharma",
    role: "Lecturer Dept. of History",
    qualification: "M.Sc., Ph.D. in Astrophysics",
    image: physicsLeadImg,
  },
  {
    name: "Ms. Priyanka Kumari",
    role: "Lecturer Dept. of Economics",
    qualification: "M.Sc., Ph.D. in Organic Chemistry",
    image: chemistryLeadImg,
  },
  {
    name: "Dr. Preeti Singh",
    role: "History Department",
    qualification: "Ph.D. in Ancient History",
    image: historyLeadImg,
  },
  {
    name: "Prof. Vikas Verma",
    role: "Political Science",
    qualification: "Ph.D. in Political Theory",
    image: polscienceLeadImg,
  },
  {
    name: "Dr. Ramesh Chandra",
    role: "Commerce Department",
    qualification: "Ph.D. in Finance & Banking",
    image: commerceLeadImg,
  },
  {
    name : "Mrs. Rekha Singh",
    role : "Lecturer Dept. of English",
    qualification: "M.Sc., Ph.D. in AI & ML",
    image: rks,
  },
  {
    name : "Roy Sir",
    role : "Vice Principal",
    qualification: "M.Sc., Ph.D. in AI & ML",
    image: roy,
  },
  {
    name : "Subhash Sir",
    role : "Political Science",
    qualification: "M.Sc., Ph.D. in AI & ML",
    image: subhash,
  },
  {
    name : "Mr. Surendra Nath Pandey",
    role : "Lecturer Dept. of Economics",
    qualification: "M.Sc., Ph.D. in AI & ML",
    image: surendar,
  },
  {
    name : "Tara Mam",
    role : "Chemistry",
    qualification: "M.Sc., Ph.D. in AI & ML",
    image: tara,
  },

    
];

export default function ManagementPage() {
  return (
    <Layout>
      {/* Banner Section */}
      <section className="relative h-64 bg-primary-gradient flex items-center">
        <div className="container mx-auto px-4 z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-primary-foreground"
          >
            Management & Leadership
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-primary-foreground/80 mt-2"
          >
            Home / Management
          </motion.p>
        </div>
        <div className="absolute inset-0 bg-black/10 mix-blend-multiply pointer-events-none" />
      </section>

      {/* Main Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-12">
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold text-[#09224f] border-b-2 border-accent pb-4 inline-block min-w-[200px]"
              >
                Department Leads
              </motion.h2>
            </div>

            {/* Grid - 5 columns on large screens, 3 on medium, 2 on small */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
              {profiles.map((profile, index) => (
                <motion.div
                  key={profile.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: (index % 5) * 0.1 }}
                  className="bg-white border border-gray-150 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group overflow-hidden"
                >
                  {/* Image Container */}
                  <div className="aspect-[3/4] w-full overflow-hidden bg-gray-100 relative">
                    <img
                      src={profile.image}
                      alt={profile.name}
                      className="w-full h-full object-cover transition-all duration-500 ease-out transform group-hover:scale-105"
                    />
                  </div>

                  {/* Body Content */}
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-base font-bold text-[#09224f] mb-1 group-hover:text-primary transition-colors">
                      {profile.name}
                    </h3>
                    <p className="text-amber-600 font-semibold text-[10px] sm:text-xs tracking-wider uppercase mb-1">
                      {profile.role}
                    </p>
                    <p className="text-gray-500 text-[10px] sm:text-xs font-medium">
                      {profile.qualification}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
