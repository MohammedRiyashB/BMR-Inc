import { Contact } from '../components/Contact';
import { PageMeta } from '../components/PageMeta';

export function ContactPage() {
  return (
    <main className="pt-16">
      <PageMeta
        title="Contact BMR Inc. | Business & Project Enquiries"
        description="Contact BMR Inc. for general enquiries, product support, project feedback, and collaboration requests."
        path="/contact"
      />
      <Contact />
    </main>
  );
}