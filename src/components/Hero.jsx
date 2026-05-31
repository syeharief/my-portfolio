export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center text-center bg-gradient-to-br from-cyan-500 to-blue-700">
      <div>
        <h1 className="text-5xl font-bold">
          Hi, I'm <span className="text-yellow-300">Syeh Nuryandiarief Pratama</span>
        </h1>
        <p className="mt-4 text-lg">
          Fullstack Developer | JavaScript | Node.js
        </p>
        <a href="#projects" className="mt-6 inline-block bg-white text-black px-6 py-2 rounded-lg">
          View Projects
        </a>
      </div>
    </section>
  );
}