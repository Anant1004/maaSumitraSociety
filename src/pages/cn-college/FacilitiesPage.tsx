import Layout from "@/components/cn-college/Layout";
import FacilitiesSection from "@/components/cn-college/FacilitiesSection";

export default function FacilitiesPage() {
  return (
    <Layout>
      <section className="relative h-64 bg-primary-gradient flex items-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">Facilities</h1>
          <p className="text-primary-foreground/80 mt-2">Home / Facilities</p>
        </div>
      </section>
      <FacilitiesSection />
    </Layout>
  );
}
