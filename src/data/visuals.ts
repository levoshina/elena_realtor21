import heroSkyline from "../assets/editorial/hero-skyline/image";
import contactsDoorway from "../assets/editorial/contacts-doorway/image";
import termsAgreement from "../assets/editorial/terms-agreement/image";
import coverageCity from "../assets/editorial/coverage-city/image";
import pricing from "../assets/editorial/pricing/image";
import audienceInterior from "../assets/editorial/audience-interior/image";
import aboutWorkspace from "../assets/editorial/about-workspace/image";
import heroResidence from "../assets/editorial/hero-residence/image";
import processPlanner from "../assets/editorial/process-planner/image";
import architecture from "../assets/editorial/architecture/image";
import mortgage from "../assets/editorial/mortgage-approval/image";
import insuredHome from "../assets/editorial/insured-home/image";
import type { PropertyImage } from "../types/content";

export const illustrations = {
  heroSkyline,
  architecture,
  mortgage,
  heroResidence,
  processPlanner,
  aboutWorkspace,
  audienceInterior,
  coverageCity,
  pricing,
  termsAgreement,
  contactsDoorway,
};
export const serviceVisuals: Record<string, PropertyImage> = {
  purchase: architecture,
  mortgage,
  insurance: insuredHome,
};
