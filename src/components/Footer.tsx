import { Mail, Linkedin, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-800/80 bg-[#0F172A]">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#F8FAFC]">Ghifary Roosfadhila</p>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Data Analyst · Tangerang Selatan, Banten, Indonesia
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#94A3B8]">
          <a
            href="mailto:ghifaryr@gmail.com"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#38BDF8]"
          >
            <Mail className="h-4 w-4" />
            ghifaryr@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/ghifaryroosfadhila"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#38BDF8]"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href="https://github.com/ghifaryroos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#38BDF8]"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
      <div className="border-t border-slate-800/80 py-4 text-center text-xs text-[#94A3B8]">
        © {new Date().getFullYear()} Ghifary Roosfadhila. All rights reserved.
      </div>
    </footer>
  );
}
