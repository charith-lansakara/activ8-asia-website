import ContactInfo from '@/components/contact-page/ContactInfo';
import ContactLocations from '@/components/contact-page/ContactLocations';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/contact-us/', {
  title: 'Contact Activ8 Asia | BPO & Outsourcing Sri Lanka',
  description:
    "Contact Activ8 Asia's teams in Sri Lanka, the UK and Australia about BPO, customer experience and managed operations solutions.",
});

const ContactUs = () => {
  return (
    <main className="bg-white">
      <ContactInfo />
      <ContactLocations />
    </main>
  );
};

export default ContactUs;
