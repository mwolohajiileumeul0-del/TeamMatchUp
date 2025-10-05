import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import TeamRecruitForm from "@/components/TeamRecruitForm";
import TeamApplyForm from "@/components/TeamApplyForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Benefits />
      <TeamRecruitForm />
      <TeamApplyForm />
      <Footer />
    </div>
  );
}
