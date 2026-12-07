import React from "react";
import htmlLogo from "../assets/html.png";
import cssLogo from "../assets/css.png";
import javaLogo from "../assets/javascript-logo-javascript-icon-transparent-free-png.png";
import reactLogo from "../assets/reactjs_logo_icon_170805(1).png";
import nextLogo from "../assets/next.png";
import tailwindcssLogo from "../assets/tailwind logo.png";
import nodeJsLogo from "../assets/node js.png";
import gitLogo from "../assets/git-logo.png";

type Skill = {
  name: string;
  percent: string;
  logo: string;
  bar: string; // fill width classes (written out in full so Tailwind detects them)
};

const skills: Skill[] = [
  { name: "HTML", percent: "95%", logo: htmlLogo, bar: "w-68 md:w-65" },
  { name: "CSS", percent: "90%", logo: cssLogo, bar: "w-65" },
  { name: "JavaScript", percent: "85%", logo: javaLogo, bar: "w-62" },
  { name: "React", percent: "80%", logo: reactLogo, bar: "w-62" },
  { name: "Next JS", percent: "80%", logo: nextLogo, bar: "w-62" },
  { name: "Tailwind CSS", percent: "90%", logo: tailwindcssLogo, bar: "w-65" },
  { name: "Node JS", percent: "80%", logo: nodeJsLogo, bar: "w-60" },
  { name: "Git", percent: "80%", logo: gitLogo, bar: "w-60" },
];

const MySkillsPage: React.FC = () => {
  return (
    <div className="mx-auto w-90 md:w-360 my-15 gap-15 md:mt-10 flex flex-col md:px-5 md:items-center md:pb-20">
      <div className="flex flex-col gap-0.5">
        <p className="text-[#1f0000] dark:text-[#f5e6d3] font-medium text-[14px] md:text-[16px] tracking-tight uppercase">
          My Skills
        </p>
        <div className="relative">
          <h3 className="text-[#eb7e14] font-bold text-[20px] md:text-[24px]">
            Technologies I Master
          </h3>
          <span className="w-10 bg-[#1f0000] dark:bg-white h-0.5 absolute -bottom-1.5 left-40 md:left-25" />
        </div>
      </div>

      <div className="flex flex-col gap-8 md:grid md:grid-cols-3 md:gap-12">
        {skills.map(({ name, percent, logo, bar }) => (
          <div key={name} className="flex gap-2 md:gap-2 items-center">
            <div className="bg-white w-20 h-20 flex items-center justify-center rounded-xl p-2 shrink-0 border border-[#1f0000] dark:border-[#eb7e14] shadow-[3px_3px_0_#1f0000] dark:shadow-[3px_3px_0_#eb7e14]">
              <img src={logo} alt="" className="w-12 md:w-22" />
            </div>
            <div className="flex flex-col items-start gap-1">
              <div className="flex w-full justify-between">
                <h4 className="text-[#1f0000] dark:text-white text-[13px] md:text-[16px] font-bold">
                  {name}
                </h4>
                <h4 className="text-[#1f0000] dark:text-white text-[13px] md:text-[16px] font-bold">
                  {percent}
                </h4>
              </div>
              <div className="w-70 h-1.5 md:h-2.5 bg-black dark:bg-white/20 rounded-2xl relative">
                <span
                  className={`bg-[#eb7e14] ${bar} h-1.5 md:h-2.5 rounded-2xl left-0 absolute`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MySkillsPage;
