import ContactForm from "../_components/forms/ContactForm";
import ContactCards from "../_components/cards/ContactCards";

export default function Contact() {
  return (
    <section className="flex flex-col xl:flex-row gap-10 px-6 md:px-10 lg:px-16 pt-6 md:pt-10 lg:pt-14 pb-32">
      <div className="flex flex-col gap-6 justify-between flex-1">
        <div>
          <h1 className="mb-6">Let&apos;s Talk</h1>
          <p className="mb-8">
            Have some big idea or brand to develop and need help? Then reach
            out! I would love to hear about your project and provide help.
          </p>
        </div>
        <ContactCards />
      </div>
      <ContactForm />
    </section>
  );
}
