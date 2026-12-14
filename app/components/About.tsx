import MotionWrapper from "@/utils/MotionWrapper";
import React from "react";
import { experience } from "@/constants";

const About = () => {
  return (
    <div
      id="about"
      className="flex flex-col justify-center px-6 md:px-20 mt-20 mb-36 md:mb-0 pt-20 w-full max-w-5xl mx-auto font-mono gap-1">
      <MotionWrapper>
        <h2 className="md:text-4xl text-center text-2xl font-bold text-white mb-5">
          About Me
        </h2>
      </MotionWrapper>
      <MotionWrapper>
        <p className="mb-3 md:text-lg font-semibold text-zinc-400">
          I am a <span className="text-cyan-300">full stack developer</span> in
          Lagos with a{" "}
          <span className="text-cyan-300">
            Bachelor&apos;s degree in Computer Science
          </span>
          . I build web and mobile products end to end with React, Next.js,
          Node.js and NestJS, including LofaBiz, a live point-of-sale app for
          Nigerian shops, and Lakes Flow, a project management tool with a
          built-in AI assistant.
        </p>
      </MotionWrapper>

      <MotionWrapper>
        <h2 className="md:text-4xl text-center text-2xl font-bold text-white mt-14 mb-10">
          Experience
        </h2>
      </MotionWrapper>
      <ol className="ml-2 border-l-2 border-slate-800">
        {experience.map((job) => (
          <li key={job.company} className="relative pl-6 md:pl-10 pb-10 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-2 h-4 w-4 rounded-full bg-cyan-300 ring-4 ring-cyan-300/20"
            />
            <MotionWrapper duration={0.5} delay={0.2}>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  {job.company}
                </h3>
                {job.period && (
                  <span className="rounded-full border border-cyan-300/40 px-3 py-1 text-xs text-cyan-300 whitespace-nowrap">
                    {job.period}
                  </span>
                )}
              </div>
              <p className="mt-1 md:text-lg font-semibold text-cyan-300">
                {job.role}
              </p>
              <p className="mt-3 text-sm md:text-base text-zinc-400">
                {job.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-slate-900 px-3 py-1 text-xs text-zinc-200">
                    {tech}
                  </li>
                ))}
              </ul>
            </MotionWrapper>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default About;
