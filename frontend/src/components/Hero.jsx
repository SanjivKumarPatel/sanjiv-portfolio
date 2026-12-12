import { personal } from "../data/personal";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center bg-gradient-to-b from-indigo-500 to-white pt-20"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Hello, I'm
        </p>
        <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl lg:text-6xl">
          {personal.name}
        </h1>
        <h2 className="mt-3 text-xl font-medium text-slate-600 sm:text-2xl">
          {personal.title}
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          {personal.tagline}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            View Projects
          </a>
          <a
            href={personal.resume}
            download="Sanjiv_Resume.pdf"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600"
          >
            Download Resume
          </a>

          <a
            href="#contact"
            className="rounded-lg px-6 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
