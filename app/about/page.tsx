import AboutPortrait from "@/app/_components/about/AboutPortrait";
import ExperienceCard from "@/app/_components/cards/ExperienceCard";
import { experience } from "@/app/data/experience";
import { education } from "@/app/data/education";
import EducationCard from "@/app/_components/cards/EducationCard";
import SkillCard from "../_components/cards/SkillCard";
import { skills } from "../data/skills";

export default function About() {
  return (
    <div className="flex flex-col xl:flex-row gap-10 px-6 md:px-10 lg:px-16 pt-6 md:pt-10 lg:pt-14 pb-32">
      <div className="flex flex-col items-center xl:items-start text-center xl:text-left flex-1 mx-auto">
        <AboutPortrait />
        <h1 className="mt-10 mb-3">My name is Helene Syre</h1>
        <p className="lead-text text-white-500/70 max-w-2xl">
          I&apos;m currently a front-end development student, but have worked as
          a graphic designer, UI/UX designer, and have experience in various
          creative fields.
        </p>
      </div>
      <div className="mt-10 xl:mt-0 flex flex-col gap-10 flex-1">
        <div>
          <h2 className="mb-8">Work experience</h2>
          <ul className="flex flex-col gap-6">
            {experience
              .slice()
              .reverse()
              .map((exp) => (
                <li key={exp.id}>
                  <ExperienceCard experience={exp} />
                </li>
              ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-8">Education</h2>
          <ul className="flex flex-col gap-6">
            {education
              .slice()
              .reverse()
              .map((edu) => (
                <li key={edu.id}>
                  <EducationCard education={edu} />
                </li>
              ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-8">What I do</h2>
          <ul className="flex flex-col gap-6">
            {skills.map((skill) => (
              <li key={skill.name}>
                <SkillCard skill={skill} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
