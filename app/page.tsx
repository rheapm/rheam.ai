import { Github, GraduationCap, Linkedin, Mail, FileDown } from "lucide-react";

const links = [
  {
    href: "https://github.com/rheapm",
    label: "GitHub",
    icon: Github,
  },
  {
    href: "https://scholar.google.com/citations?user=YOUR_ID",
    label: "Google Scholar",
    icon: GraduationCap,
  },
  {
    href: "https://linkedin.com/in/rheamarpu",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "mailto:rhea@rheam.ai",
    label: "Email",
    icon: Mail,
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24">
      <div className="w-full max-w-xl space-y-10 text-center">
        {/* Hero */}
        <section className="space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Rhea Pritham Marpu
          </h1>
          <p className="text-lg font-medium text-gray-500">
            Sr. Engineering Manager, AI/ML
          </p>
          <p className="text-base leading-relaxed text-gray-600">
            I build intelligent systems at scale — from AI-powered developer
            tools to enterprise ML platforms. Passionate about making complex
            technology accessible and impactful.
          </p>
        </section>

        {/* Links */}
        <section>
          <div className="flex items-center justify-center gap-6">
            {links.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-1.5 text-gray-400 transition-colors hover:text-gray-900"
                aria-label={label}
              >
                <Icon className="h-5 w-5" strokeWidth={1.5} />
                <span className="text-xs font-medium">{label}</span>
              </a>
            ))}
          </div>
        </section>

        {/* Resume */}
        <section>
          <a
            href="/RheaPrithamMarpu_Resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition-all hover:border-gray-400 hover:text-gray-900"
          >
            <FileDown className="h-4 w-4" />
            Download Resume
          </a>
        </section>
      </div>
    </main>
  );
}
