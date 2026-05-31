const projects = [
  {
    title: "Movie App",
    desc: "CRUD movie app with Node.js & Express"
  },
  {
    title: "Auth System",
    desc: "JWT authentication system"
  },
  {
    title: "Portfolio",
    desc: "Modern responsive portfolio"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-10 text-center">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {projects.map((p, i) => (
          <div key={i} className="bg-slate-800 p-6 rounded-xl w-64 hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2">{p.title}</h3>
            <p className="text-gray-400">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}