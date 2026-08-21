import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { QuizProvider } from "@/components/quiz/QuizProvider";
import { WhatsAppFab } from "@/components/quiz/WhatsAppFab";
import { TreatmentProvider } from "@/components/treatments/TreatmentProvider";
import { About } from "@/components/sections/About";
import { Credentials } from "@/components/sections/Credentials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { HomeCare } from "@/components/sections/HomeCare";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Location } from "@/components/sections/Location";
import { Pilates } from "@/components/sections/Pilates";
import { Testimonials } from "@/components/sections/Testimonials";
import { Treatments } from "@/components/sections/Treatments";
import { TwoWays } from "@/components/sections/TwoWays";

export default function Home() {
  return (
    // TreatmentProvider fica por dentro: o CTA do modal encaminha para o quiz
    <QuizProvider>
      <TreatmentProvider>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-700 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-canvas"
        >
          Pular para o conteúdo
        </a>

        <Header />

        <main id="conteudo">
          <Hero />
          <Credentials />
          <About />
          <TwoWays />
          <HomeCare />
          <Treatments />
          <Pilates />
          <HowItWorks />
          <Testimonials />
          <Location />
          <Faq />
          <FinalCta />
        </main>

        <Footer />
        <WhatsAppFab />
        <MotionRoot />
      </TreatmentProvider>
    </QuizProvider>
  );
}
