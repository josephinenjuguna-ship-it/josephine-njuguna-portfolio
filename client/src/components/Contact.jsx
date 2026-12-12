import { useState } from "react";
import SectionHeading from "./SectionHeading";
import Button from "./Button";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setStatus("Your message is ready. Email submission will be connected soon.");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Work Together"
          description="Have a project, opportunity or idea? I'd love to hear from you. Send me a message and let's connect."
        />

        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="font-heading text-2xl text-brand-white">
              Let's Connect
            </h3>

            <p className="mt-5 max-w-md leading-8 text-brand-white/70">
              I'm open to software engineering opportunities,
              internships, collaborations and interesting projects.
            </p>

            
<div className="mt-8 space-y-6">
  <div>
    <p className="text-sm text-brand-white/50">Email</p>
    <a
      href="mailto:your-email@example.com"
      className="text-brand-lilac hover:underline"
    >
      jnjuguna2150@gmail.com.
    </a>
  </div>

  <div>
    <p className="text-sm text-brand-white/50">Phone</p>
    <a
      href="tel:+254700000000"
      className="text-brand-lilac hover:underline"
    >
      +254 795 521 436
    </a>
  </div>

  <div>
    <p className="text-sm text-brand-white/50">Location</p>
    <p className="text-brand-lilac">Kenya</p>
  </div>

  <div>
    <p className="text-sm text-brand-white/50">GitHub</p>
    <a
      href="https://github.com/yourusername"
      target="_blank"
      rel="noopener noreferrer"
      className="text-brand-lilac hover:underline"
    >
      https://github.com/josephinenjuguna-ship-it/
    </a>
  </div>

  <div>
    <p className="text-sm text-brand-white/50">LinkedIn</p>
    <a
      href="https://www.linkedin.com/in/yourusername/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-brand-lilac hover:underline"
    >
      https://www.linkedin.com/in/josephine-njuguna-96a1a2227/
    </a>
  </div>
</div>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-white/10 bg-brand-charcoal p-6 md:p-8"
          >
            <div>
              <label className="mb-2 block text-sm text-brand-white">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-lilac"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-brand-white">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-lilac"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-brand-white">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-white/10 bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-lilac"
                placeholder="What is this about?"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-brand-white">
                Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full resize-none rounded-lg border border-white/10 bg-brand-black px-4 py-3 text-brand-white outline-none focus:border-brand-lilac"
                placeholder="Write your message..."
              />
            </div>

            <Button type="submit">
              Send Message
            </Button>

            {status && (
              <p role="status" className="text-sm text-brand-lilac">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;