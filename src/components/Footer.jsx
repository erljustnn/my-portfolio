import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400 space-y-2">
      <div className="flex justify-center gap-6">
        <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          GitHub
        </a>
        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400">
          LinkedIn
        </a>
      </div>
      <p>© {new Date().getFullYear()} {personalInfo.name} ({personalInfo.section}). Built with React, Vite & Tailwind CSS.</p>
    </footer>
  );
}