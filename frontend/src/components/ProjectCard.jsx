export default function ProjectCard({ project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md">
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        className="aspect-video w-full object-cover object-top"
      />

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-indigo-600">{project.subtitle}</p>
        <p className="mt-3 flex-1 leading-relaxed text-slate-600">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Live Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-semibold text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600"
          >
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
