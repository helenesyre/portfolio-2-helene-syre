import type { Skills } from "../../_lib/types";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function SkillCard({ skill }: { skill: Skills }) {
  const isUiUxSkill = skill.name === "UI/UX";

  return (
    <div className="flex gap-8 border border-white-500/30 rounded-lg p-7">
      <div
        className={`bg-medium-gray-500 border border-bluebell-500 rounded-lg size-20 shrink-0 ${isUiUxSkill ? "bg-linear-to-b from-medium-gray-500 to-navy-800" : ""}`}
      >
        <DotLottieReact
          src={skill.animation}
          autoplay
          loop
          width="1280"
          height="800"
          className="overflow-hidden rounded-lg lottie-animation h-full"
        />
      </div>
      <div>
        <h3 className="mb-4">{skill.name}</h3>
        <p>{skill.description}</p>
      </div>
    </div>
  );
}
