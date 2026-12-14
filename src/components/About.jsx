import { skills, experience } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">About & Technical Skills</h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          I am an Information Technology student (BSIT 251) passionate about building clean web interfaces, automating workflows, and working with Linux virtual environments and Microsoft Azure cloud infrastructure.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map(({ id, category, items }) => (
            <div
              key={id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-4">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-medium rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Experience & Training</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experience.map(({ id, title, organization, period, description }) => (
              <div
                key={id}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <div className="flex justify-between items-start gap-2">
                  <h4 className="font-semibold text-slate-900 dark:text-white">{title}</h4>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                    {period}
                  </span>
                </div>
                <p className="text-sm text-indigo-600 dark:text-indigo-400 mt-1">{organization}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}