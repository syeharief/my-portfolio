export default function Navbar() {
  return (
    <nav className="fixed w-full bg-slate-900/80 backdrop-blur z-50 px-10 py-4 flex justify-between">
      <h1 className="font-bold text-xl text-cyan-400">MyPortfolio</h1>
      <ul className="flex gap-6">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}