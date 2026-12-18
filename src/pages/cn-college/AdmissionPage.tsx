import Layout from "@/components/cn-college/Layout";
import { CollegeLink as Link } from "@/components/cn-college/CollegeContext";
import {
  CheckCircle,
  FileText,
  ExternalLink,
} from "lucide-react";

const steps = [
  {
    step: "1",
    title: "Obtain Admission Form",
    desc: "Collect the admission form from the college office during the admission period.",
  },
  {
    step: "2",
    title: "Fill the Form",
    desc: "Fill the admission form carefully with accurate personal and academic information.",
  },
  {
    step: "3",
    title: "Submit Documents",
    desc: "Attach all required documents and submit the completed application form.",
  },
  {
    step: "4",
    title: "Check Merit List",
    desc: "Selection is generally based on merit in the Class 10 examination as per JAC rules.",
  },
  {
    step: "5",
    title: "Deposit Admission Fee",
    desc: "Selected students must deposit the prescribed admission fee within the given time.",
  },
  {
    step: "6",
    title: "Admission Confirmation",
    desc: "Admission is confirmed after successful document verification and fee submission.",
  },
];

export default function AdmissionPage() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-64 bg-primary-gradient flex items-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
            Admissions
          </h1>

          <p className="text-primary-foreground/80 mt-2">
            Home / Admission
          </p>
        </div>
      </section>

      {/* Top Banner */}
      <section className="bg-accent py-4">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-accent-foreground font-semibold text-sm">
            Admissions Open for Session 2026-27 under Jharkhand Academic Council (JAC)
          </p>

          <a
            href="#apply"
            className="px-6 py-2 bg-primary text-primary-foreground rounded font-semibold text-sm hover:bg-primary-light transition-colors"
          >
            Apply for Admission
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding pb-0">
        <div className="container mx-auto">
          <div className="bg-card border rounded-lg p-6">
            <h2 className="section-title">
              Admission Procedure
            </h2>

            <p className="text-muted-foreground leading-relaxed text-justify">
              Admission to Chhotanagpur Inter College, Dugda is conducted
              according to the rules and regulations of the Jharkhand Academic
              Council (JAC), Ranchi. Selection of students is generally based
              on merit obtained in the Class 10 Examination.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container mx-auto">
          <h2 className="section-title-center">
            Admission Process
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {steps.map((s, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-5 bg-card border rounded-lg hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold shrink-0">
                  {s.step}
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    {s.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mt-1">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility + Documents */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Eligibility */}
            <div>
              <h2 className="section-title">
                Eligibility Criteria
              </h2>

              <ul className="space-y-3">
                {[
                  "Admission is conducted according to the rules and regulations of Jharkhand Academic Council (JAC), Ranchi.",
                  "Applicants must have passed Class 10 Examination from a recognized board.",
                  "Selection is generally based on merit in the Class 10 Examination.",
                  "Students must submit all required documents during admission.",
                  "Reservation benefits are available as per Government norms.",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-muted-foreground"
                  >
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />

                    <span className="text-sm">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Documents */}
            <div>
              <h2 className="section-title">
                Required Documents
              </h2>

              <div className="bg-card border rounded-lg p-5">
                <ul className="space-y-3">
                  {[
                    "Admit Card (Photocopy)",
                    "Class 10 Marksheet (Photocopy)",
                    "School Leaving Certificate / Transfer Certificate (SLC / TC)",
                    "Character Certificate",
                    "Aadhaar Card (Photocopy)",
                    "Passport Size Photographs",
                    "Caste Certificate (if applicable)",
                  ].map((doc, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <FileText className="w-4 h-4 text-accent shrink-0" />

                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Important Information */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="bg-card border rounded-lg p-6">
            <h2 className="section-title">
              Important Information
            </h2>

            <div className="space-y-3 text-muted-foreground">
              <div className="flex gap-2">
                <ExternalLink className="w-4 h-4 text-accent mt-1 shrink-0" />
                <p>
                  Students are advised to fill the admission form carefully and
                  provide accurate information.
                </p>
              </div>

              <div className="flex gap-2">
                <ExternalLink className="w-4 h-4 text-accent mt-1 shrink-0" />
                <p>
                  Incomplete applications or missing documents may lead to
                  rejection of admission.
                </p>
              </div>

              <div className="flex gap-2">
                <ExternalLink className="w-4 h-4 text-accent mt-1 shrink-0" />
                <p>
                  Original documents may be required for verification during
                  admission.
                </p>
              </div>

              <div className="flex gap-2">
                <ExternalLink className="w-4 h-4 text-accent mt-1 shrink-0" />
                <p>
                  Admission will be finalized only after verification of
                  documents and payment of the prescribed fee.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        id="apply"
        className="section-padding bg-primary-gradient text-center"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Begin Your Academic Journey With Us
          </h2>

          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Apply for admission in Science, Commerce, or Arts stream and become
            part of one of the leading educational institutions of the region.
          </p>

          <Link
            to="/contact"
            className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded font-semibold hover:bg-accent-dark transition-colors"
          >
            Contact For Admission
          </Link>
        </div>
      </section>
    </Layout>
  );
}