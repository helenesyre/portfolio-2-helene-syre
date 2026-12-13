import type { Education } from "../_lib/types";
import UsnLogo from "../_components/logos/UsnLogo";
import NoroffLogo from "../_components/logos/NoroffLogo";

export const education: Education[] = [
  {
    id: 1,
    schoolLogo: UsnLogo.apply(null),
    degree: "Bachelor in Visual Communication",
    school: "USN",
    startDate: "Aug 2019",
    endDate: "Jun 2022",
  },
  {
    id: 2,
    schoolLogo: NoroffLogo.apply(null),
    degree: "Front-end Development",
    school: "Noroff",
    startDate: "Jan 2025",
    endDate: "Dec 2026",
  },
];
