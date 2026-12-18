/* Contact page data: offices, phone numbers and map embeds */

export interface ContactOffice {
  id: string;
  /** short name used on the map tabs, e.g. "Colombo" */
  city: string;
  address: string;
  phone: string; // display format
  mapSrc: string;
  mapTitle: string;
}

export interface ContactLocation {
  id: string;
  country: string;
  offices: ContactOffice[];
}

export const CONTACT_EMAIL = 'inquiries@activ8.asia';

/** "+94 11 222 7888" → "tel:+94112227888" */
export const toTel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const contactLocations: ContactLocation[] = [
  {
    id: 'sri-lanka',
    country: 'Sri Lanka',
    offices: [
      {
        id: 'colombo',
        city: 'Colombo',
        address: 'No 11, Castle Lane, Colombo 04',
        phone: '+94 11 222 7888',
        mapTitle: 'Activ8 Asia office in Colombo, Sri Lanka',
        mapSrc:
          'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d642.1101074967539!2d79.85747667374117!3d6.8814325590511904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25994f3a165e7%3A0x427dd1a924d51775!2sActiv8%20Asia%20PVT%20LTD!5e0!3m2!1sen!2slk!4v1792748443767!5m2!1sen!2slk',
      },
      {
        id: 'kurunegala',
        city: 'Kurunegala',
        address: '160A, Dambulla Rd, Kurunegala',
        phone: '+94 37 220 8888',
        mapTitle: 'Activ8 Asia office in Kurunegala, Sri Lanka',
        mapSrc:
          'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22377.71772301855!2d80.35992356526492!3d7.480819380149538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3391953490519%3A0x6033c283925182eb!2sActiv8%20Asia%20-%20Disaster%20Recovery%20Center%20-%20Kurunegala!5e0!3m2!1sen!2slk!4v1793793534855!5m2!1sen!2slk',
      },
    ],
  },
  {
    id: 'united-kingdom',
    country: 'United Kingdom',
    offices: [
      {
        id: 'london',
        city: 'London',
        address: 'Office 15241, 182-184 High Street North, East Ham, London, E6 2JA',
        phone: '+44 7848 178966',
        mapTitle: 'Activ8 Asia office in East Ham, London, United Kingdom',
        mapSrc:
          'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2481.602140875322!2d0.0496729!3d51.5388568!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a7ef1084da4b%3A0x7c0a69b63ee4a41d!2sActiv8%20Asia%20PVT%20LTD!5e0!3m2!1sen!2slk!4v1792748954728!5m2!1sen!2slk',
      },
    ],
  },
  {
    id: 'australia',
    country: 'Australia',
    offices: [
      {
        id: 'melbourne',
        city: 'Melbourne',
        address: 'Suite 1208, 530 Little Collins Street, Melbourne VIC 3000',
        phone: '+61 2 5503 9290',
        mapTitle: 'Activ8 Asia office in Melbourne, Australia',
        // ⚠ The Australia embed provided was the same as the UK one, so this is an address-based embed.
        // Replace it with the Google Maps "Share > Embed a map" link for the Melbourne office when available.
        mapSrc:
          'https://maps.google.com/maps?q=Suite%201208%2C%20530%20Little%20Collins%20Street%2C%20Melbourne%20VIC%203000&z=16&output=embed',
      },
    ],
  },
];

/** every office as a flat list (one map tab each) */
export const allOffices = contactLocations.flatMap((loc) =>
  loc.offices.map((office) => ({ ...office, country: loc.country })),
);
