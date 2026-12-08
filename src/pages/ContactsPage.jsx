import PageHeading from '../components/ui/PageHeading.jsx';
import Section from '../components/ui/Section.jsx';
import ContactInfo from '../components/home/ContactInfo.jsx';
import WorkingHours from '../components/home/WorkingHours.jsx';
import MapSection from '../components/home/MapSection.jsx';

export default function ContactsPage() {
  return (
    <div className="contacts-page">
      <PageHeading title="Контакти" className="page-title-center" />

      <div className="contacts-grid">
        <Section id="contact-info" title="Як нас знайти">
          <ContactInfo />
        </Section>
        <Section id="working-hours" title="Робочий час">
          <WorkingHours />
        </Section>
      </div>

      <Section id="contact-map" title="На карті">
        <MapSection />
      </Section>
    </div>
  );
}