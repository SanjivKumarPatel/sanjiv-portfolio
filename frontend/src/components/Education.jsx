const education = [
  {
    title: "B.Tech, Electronics & Communication Engineering",
    org: "Gargi Memorial Institute of Technology, Baruipur",
    detail: "CGPA: 7.42",
    date: "2026",
  },
  {
    title: "Higher Secondary (WBCHSE)",
    org: "West Bengal Council of Higher Secondary Education",
    detail: "83.6%",
    date: "2022",
  },
  {
    title: "Secondary (WBBSE)",
    org: "West Bengal Board of Secondary Education",
    detail: "71.86%",
    date: "2020",
  },
];

const training = [
  {
    title: "Industrial Training: Web Development",
    org: "Euphoria GenX, GMIT Baruipur",
    date: "Aug 2024 – Sep 2024",
    detail: "Hands-on training in PHP and MySQL.",
  },
];

const certifications = [
  "AI for Students: Build Your Own Generative AI Model (NxtWave, IIT Delhi)",
  "Expert Deloitte Technology Job Simulation (Forage)",
  "Skill Development Program: Web Design (Euphoria GenX, GMIT)",
];

const achievements = [
  "1st place in 3rd Year Sessional Project: ECG Monitoring System using Arduino UNO and AD8232 sensor",
];

function Item({ title, org, detail, date }) {
  return (
    <div className="border-l-2 border-indigo-200 pl-5">
      <h4 className="font-semibold text-slate-900">{title}</h4>
      <p className="text-sm text-slate-600">{org}</p>
      <p className="text-sm text-slate-500">
        {date}
        {detail && ` · ${detail}`}
      </p>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-bold text-slate-900">Education & Training</h2>

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-indigo-700">Education</h3>
            {education.map((item) => (
              <Item key={item.title} {...item} />
            ))}

            <h3 className="pt-4 text-lg font-semibold text-indigo-700">Industrial Training</h3>
            {training.map((item) => (
              <Item key={item.title} {...item} />
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-indigo-700">Certifications</h3>
            <ul className="list-inside list-disc space-y-2 text-slate-600">
              {certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>

            <h3 className="pt-4 text-lg font-semibold text-indigo-700">Achievements</h3>
            <ul className="list-inside list-disc space-y-2 text-slate-600">
              {achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
