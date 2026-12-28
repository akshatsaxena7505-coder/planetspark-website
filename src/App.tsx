import { MotionConfig } from "framer-motion";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import HeroSection from "./components/HeroSection";
import {
  ConfidenceSection,
  CoursesSection,
  FaqSection,
  LessonSection,
} from "./components/ContentSections";
import TrialSection from "./components/TrialSection";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteHeader />
      <main>
        <HeroSection />
        <ConfidenceSection />
        <CoursesSection />
        <LessonSection />
        <FaqSection />
        <TrialSection />
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
