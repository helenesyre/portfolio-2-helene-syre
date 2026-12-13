import type { Education } from "../../_lib/types";

export default function EducationCard({ education }: { education: Education }) {
  return (
    <div className="flex gap-8 items-center border border-saffron-500 rounded-lg p-7">
      {education.schoolLogo && (
        <div className="text-white-500 border border-saffron-500 rounded-lg size-20 flex items-center justify-center shrink-0">
          {education.schoolLogo}
        </div>
      )}
      <div className="flex flex-wrap flex-col md:flex-row items-start md:items-center justify-between gap-1 w-full">
        <div>
          <p className="text-white-500/70 label-text">{education.degree}</p>
          <h3 className="my-1">{education.school}</h3>
        </div>
        <p>
          {education.startDate} - {education.endDate}
        </p>
      </div>
    </div>
  );
}
