import { Hero } from "./components/hero";
import { GamesSection } from "./components/games-section";
import { CountdownTimer } from "./components/countdown-timer";
import { TeamsSection } from "./components/teams-section";
import { BracketViewer } from "./components/bracket-viewer";
import { ScheduleSection } from "./components/schedule-section";
import { TicketsSection } from "./components/tickets-section";
import { NotificationSignup } from "./components/notification-signup";
import { Footer } from "./components/footer";
import { AdminPanel } from "./components/admin-panel";
import { Toaster } from "./components/ui/sonner";
import {
  LegalDocumentViewer,
  useLegalDocument,
} from "./components/legal-document-viewer";
import {
  WelcomePopup,
  useWelcomePopup,
} from "./components/welcome-popup";
import { CookieConsent } from "./components/cookie-consent";
import { NavigationMenuBar } from "./components/navigation-menu-bar";
import { ScrollProgress } from "./components/scroll-progress";
import { SocialMediaBar } from "./components/social-media-bar";
import { ScrollToTop } from "./components/scroll-to-top";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const { documentType, isOpen, openDocument, closeDocument } =
    useLegalDocument();
  const { isOpen: isWelcomeOpen, closePopup } =
    useWelcomePopup();
  const [activeSection, setActiveSection] = useState("hero");

  // Listen for privacy policy open event from cookie banner
  useEffect(() => {
    const handleOpenPrivacy = () => {
      openDocument("privacy");
    };

    window.addEventListener(
      "openPrivacyPolicy",
      handleOpenPrivacy,
    );
    return () =>
      window.removeEventListener(
        "openPrivacyPolicy",
        handleOpenPrivacy,
      );
  }, [openDocument]);

  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  const renderSection = () => {
    switch (activeSection) {
      case "hero":
        return (
          <motion.div
            key="hero"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen overflow-y-auto"
          >
            <Hero onNavigate={handleSectionChange} />
            <Footer
              onOpenLegalDocument={openDocument}
              onNavigate={handleSectionChange}
            />
          </motion.div>
        );
      case "games":
        return (
          <motion.div
            key="games"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen overflow-y-auto"
          >
            <CountdownTimer />
            <GamesSection />
            <Footer
              onOpenLegalDocument={openDocument}
              onNavigate={handleSectionChange}
            />
          </motion.div>
        );
      case "teams":
        return (
          <motion.div
            key="teams"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen overflow-y-auto"
          >
            <TeamsSection />
            <Footer
              onOpenLegalDocument={openDocument}
              onNavigate={handleSectionChange}
            />
          </motion.div>
        );
      case "bracket":
        return (
          <motion.div
            key="bracket"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen overflow-y-auto"
          >
            <BracketViewer />
            <Footer
              onOpenLegalDocument={openDocument}
              onNavigate={handleSectionChange}
            />
          </motion.div>
        );
      case "schedule":
        return (
          <motion.div
            key="schedule"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen overflow-y-auto"
          >
            <ScheduleSection />
            <Footer
              onOpenLegalDocument={openDocument}
              onNavigate={handleSectionChange}
            />
          </motion.div>
        );
      case "tickets":
        return (
          <motion.div
            key="tickets"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen overflow-y-auto"
          >
            <TicketsSection />
            <Footer
              onOpenLegalDocument={openDocument}
              onNavigate={handleSectionChange}
            />
          </motion.div>
        );
      case "signup":
        return (
          <motion.div
            key="signup"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen overflow-y-auto"
          >
            <NotificationSignup />
            <Footer
              onOpenLegalDocument={openDocument}
              onNavigate={handleSectionChange}
            />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-slate-950 bg-slate-100">
      <NavigationMenuBar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />
      <div className="pt-16">
        <AnimatePresence mode="wait">
          {renderSection()}
        </AnimatePresence>
      </div>
      <AdminPanel />
      <LegalDocumentViewer
        isOpen={isOpen}
        onClose={closeDocument}
        documentType={documentType}
      />
      <WelcomePopup
        isOpen={isWelcomeOpen}
        onClose={closePopup}
      />
      <CookieConsent />
      <Toaster theme="dark" />
      <ScrollProgress />
      <SocialMediaBar />
      <ScrollToTop />
    </div>
  );
}