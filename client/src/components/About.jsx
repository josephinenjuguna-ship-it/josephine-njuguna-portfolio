import SectionHeading from "./SectionHeading";

function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Get to Know Me"
          title="About Me"
          description="A little about my journey into technology and software development."
        />

        <div className="max-w-3xl space-y-5 text-base leading-8 text-brand-white/70">
          <p>
            I am a software developer with a Diploma in Information
            Communication Technology and training in Software Engineering
            from Moringa School.
          </p>

          <p>
            My journey in technology has given me exposure to software
            development, ICT support, computer systems and networking.
            I enjoy approaching challenges with curiosity, creativity
            and a problem-solving mindset.
          </p>

          <p>
            I am interested in building practical software solutions
            that address real-world problems, improve experiences and
            create meaningful impact.
          </p>

          <p>
            My goal is to continue growing as a developer, contribute
            to meaningful projects and collaborate with people who
            are passionate about technology and innovation.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;