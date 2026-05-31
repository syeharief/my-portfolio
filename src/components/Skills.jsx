const skills = [
  "HTML", "CSS", "JavaScript", "React",
  "Node.js", "Express.js", "MongoDB", "MySQL"
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-10 text-center bg-slate-900">
      <h2 className="text-3xl font-bold mb-6">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map(skill => (
          <div key={skill} className="bg-slate-800 px-5 py-3 rounded-xl hover:bg-cyan-500 transition">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}