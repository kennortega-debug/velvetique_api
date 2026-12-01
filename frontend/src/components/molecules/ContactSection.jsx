import ContactInformation from "../molecules/ContactInformation";
import ContactForm from "../molecules/ContactForm";

const ContactSection = () => {
  return (
    <main className="container">
      <div className="pre-footer">
        <ContactInformation />
        <ContactForm />
      </div>
    </main>
  );
};

export default ContactSection;
