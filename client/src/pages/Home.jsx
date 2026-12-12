import Button from "../components/Button";
import professionalPhoto from "../assets/professional-photo.jpeg";

function Home() {
  return (
    <main>
      <section
        id="home"
        className="flex min-h-[80vh] items-center px-6 py-20"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand-lilac">
              Software Developer
            </p>

            <h1 className="font-heading text-4xl font-bold leading-tight text-brand-white md:text-6xl">
              Hello, I'm Josephine Njuguna.
            </h1>

            <h2 className="mt-5 text-xl font-medium text-brand-lilac md:text-2xl">
              Problem Solver. Creative Thinker. Innovator.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-brand-white/70">
              A software developer who solves problems through technology,
              creativity and innovation. I enjoy building solutions that
              address real-world challenges and create meaningful impact.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects">
            Explore My Projects
            </Button>

            <Button href="#contact" variant="secondary">
            Contact Me
            </Button>

            <Button
            href="/cv/Josephine-Njuguna-CV.pdf"
            variant="text"
            >
            Download CV ↓
            </Button>
            </div>

          </div>

          <div className="flex justify-center">
            <img
              src={professionalPhoto}
              alt="Professional portrait of Josephine Njuguna"
              className="h-[350px] w-[280px] rounded-2xl border border-white/10 object-cover shadow-2xl md:h-[450px] md:w-[360px]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
