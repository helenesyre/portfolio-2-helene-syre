import type { Experience } from "../_lib/types";
import LarssenAmaralLogo from "../_components/logos/LarssenAmaralLogo";
import AppexLogo from "../_components/logos/AppexLogo";
import BookbuildLogo from "../_components/logos/BookbuildLogo";
import VinciLogo from "../_components/logos/VinciLogo";
import ZocialLogo from "../_components/logos/Zocial";

export const experience: Experience[] = [
  {
    id: 1,
    companyLogo: LarssenAmaralLogo.apply(null),
    role: "Internship",
    company: "Larssen Amaral",
    startDate: "Jan 2022",
    endDate: "Mar 2022",
  },
  {
    id: 2,
    companyLogo: LarssenAmaralLogo.apply(null),
    role: "Full time - Junior designer",
    company: "Larssen Amaral",
    startDate: "Aug 2022",
    endDate: "May 2023",
  },
  {
    id: 3,
    companyLogo: AppexLogo.apply(null),
    role: "Full time - Junior designer",
    company: "Appex",
    startDate: "May 2023",
    endDate: "Dec 2024",
  },
  {
    id: 4,
    companyLogo: BookbuildLogo.apply(null),
    role: "Freelance - UI/UX Designer",
    company: "Bookbuild",
    startDate: "May 2025",
    endDate: "Aug 2025",
  },
  {
    id: 5,
    companyLogo: BookbuildLogo.apply(null),
    role: "Part time - UI/UX Designer",
    company: "Bookbuild",
    startDate: "Oct 2025",
    endDate: "Aug 2026",
  },
  {
    id: 6,
    companyLogo: BookbuildLogo.apply(null),
    role: "On call - UI/UX Designer",
    company: "Bookbuild",
    startDate: "Aug 2025",
    endDate: "Current",
  },
  {
    id: 7,
    companyLogo: VinciLogo.apply(null),
    role: "Part time - Communications",
    company: "VINCI Energies",
    startDate: "Sep 2026",
    endDate: "Dec 2026",
  },
  {
    id: 8,
    companyLogo: ZocialLogo.apply(null),
    role: "Full time - Graphic Designer",
    company: "Zocial",
    startDate: "Jan 2027",
    endDate: "Current",
  },
];
