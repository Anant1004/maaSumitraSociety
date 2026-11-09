import Layout from "@/components/cn-college/Layout";
import HeroSlider from "@/components/cn-college/HeroSlider";
import CoursesSection from "@/components/cn-college/CoursesSection";
import NoticeBoard from "@/components/cn-college/NoticeBoard";
import StatsBar from "@/components/cn-college/StatsBar";
import FacilitiesSection from "@/components/cn-college/FacilitiesSection";
import NewsEventsSection from "@/components/cn-college/NewsEventsSection";

const Index = () => {
  return (
    <Layout>
      <HeroSlider />
      <StatsBar />
      <CoursesSection />
      <NoticeBoard />
      <FacilitiesSection />
      <NewsEventsSection />
    </Layout>
  );
};

export default Index;
