"use client";

import { useState } from "react";
import ServicesSection from "./ServicesSection";
import BuildingApproach from "./BuildingApproach";
import AboutSection from "./AboutSection";
import TechExpertise from "./TechExpertise";
import FounderOS from "./FounderOS";
import ContactSection from "./ContactSection";

export default function PortfolioExperience() {
  const [selectedEnquiry, setSelectedEnquiry] = useState<string | undefined>(
    undefined
  );

  return (
    <>
      <ServicesSection onSelectEnquiry={setSelectedEnquiry} />
      <BuildingApproach />
      <AboutSection />
      <TechExpertise />
      <FounderOS />
      <ContactSection preselectedEnquiry={selectedEnquiry} />
    </>
  );
}
