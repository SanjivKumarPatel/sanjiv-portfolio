import { personal } from "../data/personal";

export default function About() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-3xl font-bold text-slate-900">About Me</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
          {personal.about.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
