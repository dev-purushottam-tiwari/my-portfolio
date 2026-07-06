import SectionHeading from "../common/SectionHeading";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-28"
    >
      <div className="max-w-7xl mx-auto px-6">

        <SectionHeading
          subtitle="Let's Connect"
          title="Contact Me"
        />

        <div className="grid lg:grid-cols-2 gap-12 mt-16">

          <ContactInfo />

          <ContactForm />

        </div>

      </div>
    </section>
  );
};

export default Contact;