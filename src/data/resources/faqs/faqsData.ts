export interface FaqItem {
  question: string;
  /** Text in [square brackets] is rendered as a link. Map each label to a URL in `faqLinks` below. */
  answer: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

/**
 * ⚠ Add the real page URL for each linked label once routes are confirmed.
 * Labels left empty render as highlighted text (no link) so nothing points to a broken page.
 */
export const faqLinks: Record<string, string> = {
  'Business Process Outsourcing (BPO) services': '',
  'BPO services': '',
  'Operational Enablement Solutions': '',
  'Process Optimisation Support': '',
  'Managed Operational Solutions': '',
  'Custom Operational Delivery Models': '',
  'Business Process Outsourcing (BPO)': '',
  'BPO services in Sri Lanka': '',
  'outsourcing to Sri Lanka': '',
  Industries: '',
  'Contact Centre Operations': '',
  'Call centre outsourcing': '',
  'customer support outsourcing': '',
  'Book a Discovery Call': '',
  'Process Outsourcing Partnerships': '',
  'outsourcing pricing': '',
  'About Us': '',
  'benefits of outsourcing': '',
  'Customer Experience Solutions': '',
  'Customer Support Services': '',
};

export const faqGroups: FaqGroup[] = [
  {
    id: 'bpo',
    title: 'Business Process Outsourcing (BPO)',
    items: [
      {
        question: 'What is business process outsourcing (BPO)?',
        answer:
          'Business process outsourcing (BPO) is when a business hires an external specialist to manage specific tasks such as customer support, finance, data processing or verification. A BPO provider supplies the trained people, technology and management needed to deliver these services, allowing your internal team to focus on business growth. Learn more about our [Business Process Outsourcing (BPO) services].',
      },
      {
        question: 'What BPO services does Activ8 Asia provide?',
        answer:
          'Activ8 Asia provides a range of [BPO services], including customer support, contact centre operations, back-office services, accounting, revenue cycle management, verification and data processing. We also provide operational enablement solutions such as CRM, 3CX, workflow automation and AI support, along with dedicated and scalable workforce solutions.',
      },
      {
        question: 'What are BPO IT services?',
        answer:
          'BPO IT services combine outsourced business processes with the technology required to manage them effectively. This can include helpdesk support, CRM systems, phone systems, ticketing platforms, workflow automation and reporting dashboards. These services are part of our [Operational Enablement Solutions], which help businesses improve how their outsourced operations are managed.',
      },
      {
        question: 'What is the difference between BPO and BPM?',
        answer:
          'Business process outsourcing (BPO) means outsourcing a business process to an external provider, while business process management (BPM) focuses on designing, monitoring and improving how that process operates. Businesses can use both approaches together to improve efficiency and service quality through [Process Optimisation Support].',
      },
      {
        question: 'What is the difference between onshore, nearshore and offshore outsourcing?',
        answer:
          'Onshore outsourcing uses a provider in the same country. Nearshore outsourcing uses a provider in a nearby country or similar time zone. Offshore outsourcing uses a provider in a different country, often to access skilled talent and cost-effective services. Our [Managed Operational Solutions] can support businesses that need flexible and scalable offshore operations.',
      },
      {
        question: 'Can I outsource one business process instead of a whole department?',
        answer:
          'Yes. Businesses can outsource a single process, such as data entry, invoice processing or after-hours customer support, without outsourcing an entire department. Our [Custom Operational Delivery Models] allow businesses to start with the processes they need and expand their outsourced operations as requirements grow.',
      },
      {
        question: 'Can startups and SMEs benefit from BPO services?',
        answer:
          'Yes. Startups and SMEs can use [Business Process Outsourcing (BPO)] to access skilled support without the full cost of hiring, training and maintaining an in-house team. Outsourcing can also help smaller businesses scale their operations more quickly when demand increases.',
      },
      {
        question: 'Does outsourcing replace an in-house team?',
        answer:
          'Usually, no. Outsourcing is often used to support an existing in-house team by handling repetitive, administrative or high-volume work. This allows internal employees to focus on strategy, customers and growth. Our [Managed Operational Solutions] can be structured to work alongside your existing team.',
      },
    ],
  },
  {
    id: 'sri-lanka',
    title: 'Outsourcing to Sri Lanka',
    items: [
      {
        question: 'Why choose Sri Lanka for BPO services?',
        answer:
          'Sri Lanka offers a skilled English-speaking workforce, competitive operating costs and an established outsourcing industry. Its GMT+5:30 time zone provides convenient working-hour overlap across Asia, Australia, the Middle East and Europe, while also supporting overnight coverage for the Americas. Explore our [BPO services in Sri Lanka] to see how we support businesses through outsourced operations.',
      },
      {
        question: 'How does Sri Lanka compare with India and the Philippines for outsourcing?',
        answer:
          'India and the Philippines have larger outsourcing markets, while Sri Lanka offers a smaller market with opportunities for more personalised service and closer client relationships. Sri Lanka can be a suitable option for businesses looking for quality, flexibility and dedicated support. Learn more about our approach to [outsourcing to Sri Lanka].',
      },
      {
        question: 'What industries does Activ8 Asia support?',
        answer:
          'Activ8 Asia supports businesses across healthcare, finance and banking, e-commerce, technology, telecommunications and education. Our services can be adapted to the operational requirements, systems and customer needs of each industry. Visit our [Industries] page to explore the sectors we support.',
      },
    ],
  },
  {
    id: 'call-centre',
    title: 'Call Centre and Customer Support',
    items: [
      {
        question: 'What is the difference between a call centre and a contact centre?',
        answer:
          'A call centre mainly handles customer interactions by phone, while a contact centre supports customers across multiple channels, including phone, email, live chat, social media and messaging platforms. Our [Contact Centre Operations] help businesses manage customer interactions across the channels their customers use.',
      },
      {
        question: 'Should I build an in-house call centre or outsource it?',
        answer:
          'An in-house call centre requires your business to manage recruitment, training, technology and staff. [Call centre outsourcing] provides access to trained teams, established systems and quality monitoring without requiring you to build the entire operation internally. It can be particularly useful for businesses that need to scale or provide extended service hours.',
      },
      {
        question: 'When should a business outsource customer support?',
        answer:
          'A business may consider [customer support outsourcing] when it experiences long wait times, missed calls or emails, rising support costs, staff workload or plans to expand into new markets. Outsourcing can help maintain customer service quality while allowing your internal team to focus on core business activities.',
      },
    ],
  },
  {
    id: 'working-with-us',
    title: 'Working With Activ8 Asia',
    items: [
      {
        question: 'What is the BPO onboarding process at Activ8 Asia?',
        answer:
          'The onboarding process starts with a discovery call to understand your business goals and existing processes. We then agree on the scope, service levels and reporting requirements before recruiting and training the team, setting up systems and launching the service. A dedicated delivery lead supports the process throughout. You can [Book a Discovery Call] to discuss your requirements.',
      },
      {
        question: 'How can I outsource an in-house process without disrupting my business?',
        answer:
          'The process can be transferred gradually to minimise disruption. This typically involves documenting the existing process, training the outsourced team alongside your staff, starting with a smaller workload and increasing responsibility once quality is confirmed. Our [Process Outsourcing Partnerships] support businesses through this type of structured transition.',
      },
      {
        question: 'How do I communicate with an outsourced team?',
        answer:
          'You can work with a dedicated delivery lead and agreed communication channels such as email, messaging platforms and video calls. Regular performance reports can also provide visibility into service delivery and progress. Our [Managed Operational Solutions] are designed to provide structured oversight and ongoing operational support.',
      },
      {
        question: 'How much do outsourcing services cost?',
        answer:
          'Outsourcing costs depend on the type of service, workload and pricing model. Common options include a monthly fee per dedicated team member, per-task or per-transaction pricing, and fixed project pricing. We can recommend the most suitable [outsourcing pricing] model based on your workload, requirements and budget.',
      },
      {
        question: 'Does Activ8 Asia provide NDAs and SLAs for BPO services?',
        answer:
          'Yes, where agreed as part of the engagement. Non-disclosure agreements (NDAs) help protect confidential business information, while service level agreements (SLAs) define measurable service standards such as response times, accuracy and availability. You can learn more about Activ8 Asia and its approach on our [About Us] page.',
      },
      {
        question: 'How can I measure the ROI of outsourcing?',
        answer:
          'To measure outsourcing ROI, compare your previous in-house costs, including salaries, recruitment, training, software and office space, with the cost of the outsourced service. You can also measure improvements such as faster response times, fewer errors, better customer satisfaction and increased employee productivity. Explore the [benefits of outsourcing] to understand how BPO can support operational efficiency and business growth.',
      },
    ],
  },
  {
    id: 'cx-solutions',
    title: 'CX Solutions',
    items: [
      {
        question: 'What is customer experience (CX) outsourcing?',
        answer:
          'Customer experience (CX) outsourcing is when a business works with an external provider to manage customer interactions across channels such as phone, email, live chat and messaging. It helps businesses maintain consistent customer support while allowing internal teams to focus on core operations. Explore our [Customer Experience Solutions] to learn more.',
      },
      {
        question: 'What customer experience services does Activ8 Asia provide?',
        answer:
          'Activ8 Asia provides customer experience services including contact centre operations, customer support and helpdesk services. These solutions help businesses manage customer enquiries, provide timely support and maintain consistent service across different communication channels. Explore our [Customer Experience Solutions] to see how we can support your business.',
      },
      {
        question: 'How can CX outsourcing improve customer satisfaction?',
        answer:
          'CX outsourcing can improve customer satisfaction by providing trained support teams, faster responses and consistent customer service across multiple channels. It can also help businesses manage higher support volumes without placing additional pressure on their internal teams.',
      },
      {
        question: 'Which customer service channels can an outsourced CX team manage?',
        answer:
          'An outsourced CX team can manage multiple customer communication channels, including phone, email, live chat, social media and messaging platforms. A [Contact Centre Operations] solution can help businesses bring these interactions together and provide a more consistent customer experience.',
      },
      {
        question: 'When should a business consider outsourcing its customer experience?',
        answer:
          'A business may consider CX outsourcing when customer enquiries are increasing, response times are becoming longer, internal teams are overloaded or the business needs to provide support across additional channels or extended hours. [Customer Support Services] can help businesses scale their customer service operations while maintaining service quality.',
      },
    ],
  },
];