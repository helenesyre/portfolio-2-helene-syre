import type { Education } from "../../_lib/types";

export default function EducationCard({ education }: { education: Education }) {
  return (
    <div className="flex gap-8 items-center border border-saffron-500 rounded-lg p-7 bg-medium-gray-500 bg-linear-[319deg] bg-linear-to-r from-saffron-700 from-0% via-saffron-700/0 via-40% to-saffron-700 to-90% ... bg-blend-overlay">
      {education.schoolLogo && (
        <div className="bg-black-500 text-white-500 border border-saffron-500 rounded-lg size-20 flex items-center justify-center shrink-0">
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
