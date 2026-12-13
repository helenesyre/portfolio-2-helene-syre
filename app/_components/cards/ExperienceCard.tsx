import type { Experience } from "../../_lib/types";

export default function ExperienceCard({
  experience,
}: {
  experience: Experience;
}) {
  return (
    <div className="flex gap-8 items-center border border-bluebell-500 rounded-lg p-7">
      {experience.companyLogo && (
        <div className="text-white-500 border border-bluebell-500 rounded-lg size-20 flex items-center justify-center shrink-0">
          {experience.companyLogo}
        </div>
      )}
      <div className="flex flex-wrap flex-col md:flex-row items-start md:items-center justify-between gap-1 w-full">
        <div>
          <p className="text-white-500/70 label-text">{experience.role}</p>
          <h3 className="my-1">{experience.company}</h3>
        </div>
        <p>
          {experience.startDate} - {experience.endDate}
        </p>
      </div>
    </div>
  );
}
