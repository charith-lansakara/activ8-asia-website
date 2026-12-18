export type GlossaryCategory =
  | 'BPO'
  | 'Customer Experience'
  | 'Operational Enablement'
  | 'Managed Operations'
  | 'Compliance'
  | 'General';

export interface GlossaryTerm {
  term: string;
  category: GlossaryCategory;
  definition: string;
  related: string;
  href?: string; // add the page URL for each "Related" item once routes are confirmed
}

export const glossaryCategories: GlossaryCategory[] = [
  'BPO',
  'Customer Experience',
  'Operational Enablement',
  'Managed Operations',
  'Compliance',
  'General',
];

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: '3CX',
    category: 'Operational Enablement',
    definition:
      'A business phone system that runs over the internet instead of traditional phone lines. It lets teams make and take calls, route them to the right person and connect calls with other tools such as a CRM.',
    related: 'Operational Enablement Solutions → 3CX Communication Solutions',
  },
  {
    term: 'Accounts Payable (AP)',
    category: 'BPO',
    definition:
      'The money a business owes to its suppliers. Managing it means checking invoices, getting approvals and paying on time.',
    related: 'BPO → Accounting & Finance Support',
  },
  {
    term: 'Accounts Receivable (AR)',
    category: 'BPO',
    definition:
      'The money customers owe a business. Managing it means sending invoices, tracking payments and following up on overdue amounts.',
    related: 'BPO → Accounting & Finance Support',
  },
  {
    term: 'Administrative Processing',
    category: 'BPO',
    definition:
      'Routine office work such as updating records, handling forms and managing documents, done accurately so internal teams can focus on core work.',
    related: 'BPO → Administrative Processing',
  },
  {
    term: 'AI-Enabled Operational Support',
    category: 'Operational Enablement',
    definition:
      'Using artificial intelligence (AI) to help people work faster, for example by sorting enquiries, suggesting replies or spotting trends. People stay in control; the AI does the repetitive parts.',
    related: 'Operational Enablement Solutions → AI-Enabled Operational Support',
  },
  {
    term: 'Average Handle Time (AHT)',
    category: 'Customer Experience',
    definition:
      'The average time an agent spends on one customer interaction, including talk time, hold time and follow-up work. It helps measure efficiency without losing sight of quality.',
    related: 'Customer Experience Solutions',
  },
  {
    term: 'Back Office Operations',
    category: 'BPO',
    definition:
      'The behind-the-scenes work that keeps a business running, such as data entry, finance tasks and records management. Customers do not see it, but they feel it when it goes wrong.',
    related: 'BPO → Back Office Operations',
  },
  {
    term: 'Backfill',
    category: 'Managed Operations',
    definition:
      'Replacing a team member who leaves or is on leave so work continues without a gap. In a managed model, the provider handles this for the client.',
    related: 'Managed Operational Solutions → Dedicated Resource Models',
  },
  {
    term: 'Background Verification',
    category: 'BPO',
    definition:
      'Checking that the information a candidate, customer or partner has provided is true. This can include identity, employment history, education and references.',
    related: 'BPO → Verification & Background Verification Services',
  },
  {
    term: 'Bookkeeping',
    category: 'BPO',
    definition:
      "Recording a business's daily financial transactions, such as sales, purchases and payments, so the accounts are accurate and up to date.",
    related: 'BPO → Accounting & Finance Support',
  },
  {
    term: 'Business Process Outsourcing (BPO)',
    category: 'BPO',
    definition:
      'Hiring an outside partner to run specific business tasks, such as customer support, finance or data processing, so a company can save costs, scale faster and focus on its core work.',
    related: 'Business Process Outsourcing (BPO)',
  },
  {
    term: 'Claims Processing',
    category: 'BPO',
    definition:
      'In healthcare, preparing and submitting insurance claims for patient care, then tracking them until they are paid.',
    related: 'BPO → Revenue Cycle Management',
  },
  {
    term: 'Contact Centre',
    category: 'Customer Experience',
    definition:
      'A team that handles customer conversations across phone, email, chat and social media. A traditional call centre handles phone calls only.',
    related: 'Customer Experience Solutions → Contact Centre Operations',
  },
  {
    term: 'Content Moderation',
    category: 'BPO',
    definition:
      "Reviewing user-posted content such as comments, reviews or images to remove anything harmful, false or against a platform's rules.",
    related: 'BPO → Data Processing & Operational Support',
  },
  {
    term: 'CRM (Customer Relationship Management)',
    category: 'Operational Enablement',
    definition:
      "Software that stores every customer's details and history in one place, such as Salesforce or HubSpot. It helps teams give consistent, informed service.",
    related: 'Operational Enablement Solutions → CRM Enablement',
  },
  {
    term: 'CRM Enablement',
    category: 'Operational Enablement',
    definition:
      'Setting up, customising and connecting a CRM so it fits how a team actually works, and helping people use it well.',
    related: 'Operational Enablement Solutions → CRM Enablement',
  },
  {
    term: 'Customer Experience (CX)',
    category: 'Customer Experience',
    definition:
      'How customers feel about every interaction with a business, from the first enquiry to after-sales support.',
    related: 'Customer Experience Solutions',
  },
  {
    term: 'Customer Journey Mapping',
    category: 'Customer Experience',
    definition:
      'Drawing out each step a customer takes with a business to find where things work well and where they get stuck.',
    related: 'Customer Experience Solutions → CX Management',
  },
  {
    term: 'Customer Satisfaction Score (CSAT)',
    category: 'Customer Experience',
    definition:
      'A quick rating customers give after an interaction, usually on a scale of 1 to 5. It shows how happy they were with the service they received.',
    related: 'Customer Experience Solutions',
  },
  {
    term: 'Customer Support Services',
    category: 'Customer Experience',
    definition: 'Helping customers with questions, problems and requests before, during and after a purchase.',
    related: 'Customer Experience Solutions → Customer Support Services',
  },
  {
    term: 'Dashboard',
    category: 'Operational Enablement',
    definition:
      'A single screen that shows key numbers and trends in real time, so managers can see how operations are performing at a glance.',
    related: 'Operational Enablement Solutions → Reporting & Operational Analytics',
  },
  {
    term: 'Data Cleansing',
    category: 'BPO',
    definition:
      'Finding and fixing errors in data, such as duplicates, typos or missing details, so it can be trusted.',
    related: 'BPO → Data Processing & Operational Support',
  },
  {
    term: 'Data Entry',
    category: 'BPO',
    definition:
      'Accurately typing or transferring information into a system, such as customer records, orders or forms.',
    related: 'BPO → Data Processing & Operational Support',
  },
  {
    term: 'Data Migration',
    category: 'Operational Enablement',
    definition:
      'Moving data safely from one system to another, for example from spreadsheets into a new CRM, without losing or damaging it.',
    related: 'Operational Enablement Solutions → CRM Enablement',
  },
  {
    term: 'Dedicated Delivery Lead',
    category: 'Managed Operations',
    definition:
      'One named person at Activ8 Asia who is responsible for your account, day-to-day delivery and communication.',
    related: 'Managed Operational Solutions',
  },
  {
    term: 'Dedicated Resource Model',
    category: 'Managed Operations',
    definition:
      "A setup where a team works only for one client, following that client's processes and tools, while the provider handles hiring, payroll and infrastructure.",
    related: 'Managed Operational Solutions → Dedicated Resource Models',
  },
  {
    term: 'Denial Management',
    category: 'BPO',
    definition:
      'In healthcare billing, finding out why an insurance claim was rejected, fixing the issue and resubmitting it so the provider gets paid.',
    related: 'BPO → Revenue Cycle Management',
  },
  {
    term: 'Discovery Call',
    category: 'General',
    definition:
      'A first conversation where we learn about your goals, processes and challenges before recommending a solution.',
    related: 'Book a Discovery Call',
  },
  {
    term: 'Electronic Health Record (EHR)',
    category: 'BPO',
    definition:
      "A digital version of a patient's medical record, used by healthcare providers to store and share patient information.",
    related: 'BPO → Revenue Cycle Management',
  },
  {
    term: 'Employment Verification',
    category: 'BPO',
    definition: "Confirming a candidate's past jobs, job titles and dates of employment with former employers.",
    related: 'BPO → Verification & Background Verification Services',
  },
  {
    term: 'End-to-End Process Ownership',
    category: 'Managed Operations',
    definition:
      'When the outsourcing partner takes full responsibility for a process from start to finish, including staffing, quality and reporting.',
    related: 'Managed Operational Solutions → Process Outsourcing Partnerships',
  },
  {
    term: 'Escalation',
    category: 'Customer Experience',
    definition:
      'Passing an issue to a more senior or specialised person when the first contact cannot solve it, following a clear, agreed process.',
    related: 'Customer Experience Solutions',
  },
  {
    term: 'Financial Reconciliation',
    category: 'BPO',
    definition:
      'Comparing two sets of records, such as bank statements and accounting books, to make sure they match and to explain any differences.',
    related: 'BPO → Accounting & Finance Support',
  },
  {
    term: 'First Contact Resolution (FCR)',
    category: 'Customer Experience',
    definition:
      'The share of customer issues solved in the very first interaction, with no need to call back or follow up.',
    related: 'Customer Experience Solutions',
  },
  {
    term: 'GDPR',
    category: 'Compliance',
    definition:
      "The General Data Protection Regulation, the European Union's law on how personal data must be collected, stored and protected.",
    related: 'About Us / Security & Compliance',
  },
  {
    term: 'Helpdesk',
    category: 'Customer Experience',
    definition:
      'A support point where customers or employees can get help with questions or technical issues, usually through a ticketing system.',
    related: 'Customer Experience Solutions → Helpdesk & Customer Engagement Support',
  },
  {
    term: 'HIPAA',
    category: 'Compliance',
    definition:
      "The Health Insurance Portability and Accountability Act, a US law that protects patients' health information.",
    related: 'Industries → Healthcare',
  },
  {
    term: 'Identity Verification',
    category: 'BPO',
    definition:
      'Confirming a person is who they say they are by checking documents and details against trusted sources.',
    related: 'BPO → Verification & Background Verification Services',
  },
  {
    term: 'Inbound Operations',
    category: 'Customer Experience',
    definition:
      'Handling calls and messages that customers start, such as questions, orders and complaints.',
    related: 'Customer Experience Solutions → Inbound & Outbound Operations',
  },
  {
    term: 'Interactive Voice Response (IVR)',
    category: 'Operational Enablement',
    definition:
      'The automated phone menu that greets callers ("Press 1 for billing") and routes them to the right team.',
    related: 'Operational Enablement Solutions → 3CX Communication Solutions',
  },
  {
    term: 'ISO/IEC 27001',
    category: 'Compliance',
    definition:
      'An international standard for managing information security. It sets out how an organisation should protect the data it handles.',
    related: 'About Us / Security & Compliance',
  },
  {
    term: 'Key Performance Indicator (KPI)',
    category: 'General',
    definition:
      'A measurable number that shows whether a goal is being met, such as response time or customer satisfaction.',
    related: 'All services',
  },
  {
    term: 'Know Your Customer (KYC)',
    category: 'BPO',
    definition:
      "Checks that banks and financial businesses carry out to confirm a customer's identity and reduce the risk of fraud.",
    related: 'BPO → Verification & Background Verification Services',
  },
  {
    term: 'Knowledge Base',
    category: 'Customer Experience',
    definition:
      'A searchable library of answers, guides and procedures that agents and customers use to solve problems quickly and consistently.',
    related: 'Customer Experience Solutions',
  },
  {
    term: 'L1, L2 and L3 Support',
    category: 'Customer Experience',
    definition:
      'Levels of support. L1 handles common questions, L2 handles more technical issues and L3 handles the most complex problems, often with specialists.',
    related: 'Customer Experience Solutions → Helpdesk & Customer Engagement Support',
  },
  {
    term: 'Lead Generation',
    category: 'Customer Experience',
    definition:
      'Finding and reaching potential customers who may be interested in a product or service, often through outbound calls or emails.',
    related: 'Customer Experience Solutions → Inbound & Outbound Operations',
  },
  {
    term: 'Managed Operations',
    category: 'Managed Operations',
    definition:
      'A model where an outside partner runs part of your operations for you and is accountable for the results, not just the staff.',
    related: 'Managed Operational Solutions → Managed Operations Support',
  },
  {
    term: 'Medical Billing',
    category: 'BPO',
    definition:
      'Creating and sending bills for healthcare services to insurers and patients, then following up until they are paid.',
    related: 'BPO → Revenue Cycle Management',
  },
  {
    term: 'Medical Coding',
    category: 'BPO',
    definition: 'Turning diagnoses and treatments into standard codes that insurers use to process claims.',
    related: 'BPO → Revenue Cycle Management',
  },
  {
    term: 'Net Promoter Score (NPS)',
    category: 'Customer Experience',
    definition:
      'A measure of customer loyalty based on one question: "How likely are you to recommend us to a friend?"',
    related: 'Customer Experience Solutions',
  },
  {
    term: 'Omnichannel Support',
    category: 'Customer Experience',
    definition:
      'Supporting customers across phone, email, chat and social media in a connected way, so they never have to repeat themselves when switching channels.',
    related: 'Customer Experience Solutions → Omni-Channel Customer Operations',
  },
  {
    term: 'On-Premise vs Cloud',
    category: 'Operational Enablement',
    definition:
      'On-premise systems run on hardware in your own office. Cloud systems run on the internet and can be used from anywhere.',
    related: 'Operational Enablement Solutions → 3CX Communication Solutions',
  },
  {
    term: 'Onboarding',
    category: 'General',
    definition:
      'The setup stage at the start of a partnership, including learning your processes, training the team and connecting systems.',
    related: 'All services',
  },
  {
    term: 'Operational Enablement',
    category: 'Operational Enablement',
    definition:
      'Giving teams the right tools, systems and automation, such as CRM, phone systems and reporting, so they can work more efficiently.',
    related: 'Operational Enablement Solutions',
  },
  {
    term: 'Outbound Operations',
    category: 'Customer Experience',
    definition:
      'Contacting customers or prospects first, for example for follow-ups, surveys, reminders or sales.',
    related: 'Customer Experience Solutions → Inbound & Outbound Operations',
  },
  {
    term: 'Outsourcing',
    category: 'General',
    definition: 'Handing specific tasks or functions to an outside partner instead of doing them in-house.',
    related: 'Business Process Outsourcing (BPO)',
  },
  {
    term: 'Payroll Administration',
    category: 'BPO',
    definition: 'Calculating and processing employee pay, deductions and related records accurately and on time.',
    related: 'BPO → Business Support Services',
  },
  {
    term: 'PBX (Private Branch Exchange)',
    category: 'Operational Enablement',
    definition:
      "A business's internal phone network that connects extensions and routes calls. Modern PBX systems, like 3CX, run over the internet.",
    related: 'Operational Enablement Solutions → 3CX Communication Solutions',
  },
  {
    term: 'PCI DSS',
    category: 'Compliance',
    definition:
      'The Payment Card Industry Data Security Standard, a set of rules for keeping card payment details safe.',
    related: 'About Us / Security & Compliance',
  },
  {
    term: 'Pre-Employment Screening',
    category: 'BPO',
    definition:
      'Checks carried out on job candidates before hiring, such as identity, work history and references.',
    related: 'BPO → Verification & Background Verification Services',
  },
  {
    term: 'Process Optimisation',
    category: 'Operational Enablement',
    definition:
      'Reviewing how work gets done and removing delays, duplication and errors so it runs faster and costs less.',
    related: 'Operational Enablement Solutions → Process Optimization Support',
  },
  {
    term: 'Quality Assurance (QA)',
    category: 'General',
    definition:
      'Regularly checking work, such as calls, tickets or data, against agreed standards to keep quality high and consistent.',
    related: 'All services',
  },
  {
    term: 'Ramp-Up',
    category: 'General',
    definition: 'The period when a new team or service grows from launch to full capacity.',
    related: 'Managed Operational Solutions → Scalable Workforce Solutions',
  },
  {
    term: 'Records Management',
    category: 'BPO',
    definition:
      'Organising, storing and maintaining business documents so they are easy to find, secure and compliant.',
    related: 'BPO → Administrative Processing',
  },
  {
    term: 'Reference Checks',
    category: 'BPO',
    definition:
      "Contacting a candidate's previous managers or colleagues to confirm their skills, conduct and work history.",
    related: 'BPO → Verification & Background Verification Services',
  },
  {
    term: 'Revenue Cycle Management (RCM)',
    category: 'BPO',
    definition:
      'The full financial process of a healthcare provider, from patient registration and coding to billing, claims and payment collection.',
    related: 'BPO → Revenue Cycle Management',
  },
  {
    term: 'Role-Based Access',
    category: 'Compliance',
    definition:
      'A security practice where people can only see and use the systems and data they need for their job.',
    related: 'About Us / Security & Compliance',
  },
  {
    term: 'Root-Cause Analysis',
    category: 'General',
    definition:
      'Finding the real reason a problem happens, not just its symptoms, so it can be fixed for good.',
    related: 'Customer Experience Solutions → CX Management',
  },
  {
    term: 'Scalable Workforce',
    category: 'Managed Operations',
    definition:
      'A team that can grow or shrink quickly to match demand, such as seasonal peaks or new product launches.',
    related: 'Managed Operational Solutions → Scalable Workforce Solutions',
  },
  {
    term: 'Service Level Agreement (SLA)',
    category: 'General',
    definition:
      'A written agreement that sets the service standards a provider must meet, such as response times, accuracy and availability.',
    related: 'All services',
  },
  {
    term: 'Standard Operating Procedure (SOP)',
    category: 'General',
    definition:
      'Step-by-step written instructions for how a task should be done, so everyone does it the same way every time.',
    related: 'All services',
  },
  {
    term: 'Ticketing System',
    category: 'Customer Experience',
    definition:
      'Software that logs every customer request as a "ticket" so it can be tracked, assigned and resolved without being lost.',
    related: 'Customer Experience Solutions → Helpdesk & Customer Engagement Support',
  },
  {
    term: 'Transition',
    category: 'Managed Operations',
    definition:
      'Moving a process or team from a client, or a previous provider, to a new partner in a planned, low-risk way.',
    related: 'Managed Operational Solutions → Process Outsourcing Partnerships',
  },
  {
    term: 'Turnaround Time (TAT)',
    category: 'General',
    definition: 'How long it takes to complete a task or request from start to finish.',
    related: 'All services',
  },
  {
    term: 'Virtual Administrative Support',
    category: 'BPO',
    definition:
      'Remote help with everyday admin tasks such as scheduling, email management and document handling.',
    related: 'BPO → Business Support Services',
  },
  {
    term: 'Voice of the Customer (VoC)',
    category: 'Customer Experience',
    definition:
      'Collecting and studying what customers say through surveys, reviews and conversations to improve products and service.',
    related: 'Customer Experience Solutions → CX Management',
  },
  {
    term: 'VoIP (Voice over Internet Protocol)',
    category: 'Operational Enablement',
    definition:
      'Making phone calls over the internet instead of traditional phone lines. It is usually cheaper and more flexible.',
    related: 'Operational Enablement Solutions → 3CX Communication Solutions',
  },
  {
    term: 'Workflow Automation',
    category: 'Operational Enablement',
    definition:
      'Using software to carry out repetitive steps automatically, such as sending updates or assigning tasks, so people can focus on higher-value work.',
    related: 'Operational Enablement Solutions → Workflow Automation',
  },
];