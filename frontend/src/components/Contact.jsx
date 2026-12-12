import { personal } from "../data/personal";

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold text-slate-900">Get In Touch</h2>
        <p className="mt-4 text-lg text-slate-600">
          I am open to full stack and software engineering roles. Send me a message and I will
          reply as soon as I can.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${personal.email}`}
            className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Email Me
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600"
          >
            LinkedIn
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600"
          >
            GitHub
          </a>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          {personal.email} · {personal.phone} · {personal.location}
        </p>
      </div>
    </section>
  );
}
