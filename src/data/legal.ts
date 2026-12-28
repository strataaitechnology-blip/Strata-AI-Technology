import type { LegalSection } from "@/types";

export const termsSections: LegalSection[] = [
  {
    id: "acceptance",
    title: "1.1 Acceptance",
    paragraphs: [
      'By accessing our website, engaging our services, or purchasing our digital products (together, the "Services"), you ("Client" or "User") agree to these Terms. If you act for an organisation, you confirm you have authority to bind it. If you do not agree, do not use the Services.',
    ],
  },
  {
    id: "services",
    title: "1.2 Services",
    paragraphs: [
      'Strata AI provides AI research and development, Agentic AI solutions, web and mobile application development, software engineering, UI/UX design, and related digital products. The specific scope, deliverables, timelines, and fees of each engagement are set out in a written proposal, quotation, statement of work, or order form ("Engagement Document"). If an Engagement Document conflicts with these Terms, the Engagement Document prevails for that engagement.',
    ],
  },
  {
    id: "client-responsibilities",
    title: "1.3 Client Responsibilities",
    paragraphs: [
      "The Client shall (a) provide accurate information, materials, access, and timely feedback; (b) ensure it holds all rights and consents necessary for content and data it supplies; and (c) designate an authorised representative. Delays caused by the Client may extend timelines and may affect fees.",
    ],
  },
  {
    id: "fees-and-payment",
    title: "1.4 Fees and Payment",
    list: [
      "Project-based work: Fees, milestones, and deposits are stated in the Engagement Document. Unless agreed otherwise, invoices are payable within [7/14/30] days of issue.",
      "Late payment: Strata AI may suspend work or access to deliverables for overdue amounts and may charge reasonable late fees where permitted by law.",
      "Taxes: Fees exclude applicable taxes, duties, withholding, and bank or transfer charges, which are the Client's responsibility unless stated otherwise.",
      "Currency: Fees are payable in the currency stated in the invoice.",
    ],
  },
  {
    id: "subscriptions",
    title: "1.5 Subscriptions",
    paragraphs: [
      "Subscription plans (monthly or yearly) renew automatically for successive periods of the same length unless cancelled before the renewal date in accordance with the Refund & Cancellation Policy. Strata AI may change subscription prices on at least [30] days' written notice, effective from the next renewal. Non-payment may result in suspension or termination of access.",
    ],
  },
  {
    id: "intellectual-property",
    title: "1.6 Intellectual Property",
    list: [
      "Client materials: The Client retains ownership of all pre-existing materials, data, and content it supplies.",
      'Deliverables: Upon receipt of full payment, ownership of custom deliverables created specifically for the Client transfers to the Client, as stated in the Engagement Document, excluding Strata AI Background IP and Third-Party Components.',
      'Strata AI Background IP: Strata AI retains all rights in its pre-existing and independently developed tools, frameworks, code libraries, models, templates, methodologies, and know-how ("Background IP"), and grants the Client a non-exclusive, worldwide, perpetual licence to use any Background IP embedded in deliverables solely as part of those deliverables.',
      "Digital products and subscriptions: These are licensed, not sold. Licences are limited, non-exclusive, non-transferable, and for the Client's internal use only, unless stated otherwise.",
      "Portfolio: Unless the Client objects in writing, Strata AI may reference the Client's name and the general nature of the work in its portfolio, excluding confidential information.",
    ],
  },
  {
    id: "ai-specific-terms",
    title: "1.7 AI-Specific Terms",
    list: [
      "AI systems may produce outputs that are inaccurate, incomplete, biased, or non-unique. The Client is responsible for reviewing and validating AI outputs before relying on them.",
      "Strata AI does not guarantee any particular AI output, model performance, accuracy rate, or business outcome.",
      "The Client shall not use AI deliverables for unlawful, deceptive, discriminatory, or harmful purposes, or in high-risk contexts (for example, medical, legal, or safety-critical decisions) without appropriate human oversight and compliance with applicable law.",
      "Client data will not be used to train models made available to other clients without the Client's written consent.",
    ],
  },
  {
    id: "third-party-services",
    title: "1.8 Third-Party Services and Open Source",
    paragraphs: [
      "Our Services may rely on third-party tools, APIs, AI model providers, hosting, payment processors, and open-source software, each subject to its own terms and licences. Strata AI is not responsible for third-party service availability, changes, or failures. Third-party costs (for example, API usage, hosting, and licences) are charged to the Client where specified in the Engagement Document.",
    ],
  },
  {
    id: "confidentiality",
    title: "1.9 Confidentiality",
    paragraphs: [
      "Each party shall keep the other's non-public business, technical, and financial information confidential, use it only for the engagement, and disclose it only to personnel and advisers who need it and are bound by confidentiality, or where required by law. These obligations survive termination for [3] years.",
    ],
  },
  {
    id: "acceptable-use",
    title: "1.10 Acceptable Use",
    paragraphs: [
      "You must not (a) violate any applicable law, including Pakistan's Prevention of Electronic Crimes Act, 2016; (b) infringe intellectual property or privacy rights; (c) introduce malware or attempt unauthorised access; (d) reverse engineer or resell the Services except as permitted; or (e) use the Services to generate unlawful or abusive content.",
    ],
  },
  {
    id: "warranties-and-liability",
    title: "1.11 Warranties and Limitation of Liability",
    list: [
      'Strata AI will perform services with reasonable skill and care. Except as expressly stated, the Services are provided "as is" and all implied warranties are excluded to the fullest extent permitted by law.',
      "To the extent permitted by law, Strata AI is not liable for indirect, incidental, special, or consequential loss, including loss of profit, revenue, data, or goodwill.",
      "Strata AI's total aggregate liability arising from an engagement shall not exceed the fees paid by the Client for that engagement in the [12] months preceding the claim.",
      "Nothing in these Terms excludes liability that cannot be excluded by law.",
    ],
  },
  {
    id: "indemnity",
    title: "1.12 Indemnity",
    paragraphs: [
      "The Client shall indemnify Strata AI against third-party claims arising from the Client's materials, its misuse of deliverables, or its breach of these Terms.",
    ],
  },
  {
    id: "termination",
    title: "1.13 Termination",
    paragraphs: [
      "Either party may terminate an engagement for material breach not remedied within [14] days of written notice. Strata AI may suspend or terminate access immediately for unlawful use or non-payment. On termination, the Client shall pay for work performed and costs incurred up to the termination date. Clauses that by nature should survive (including payment, intellectual property, confidentiality, liability, and governing law) will survive.",
    ],
  },
  {
    id: "force-majeure",
    title: "1.14 Force Majeure",
    paragraphs: [
      "Neither party is liable for delay or failure caused by events beyond its reasonable control, including natural disasters, power or internet outages, third-party service failures, governmental action, or war.",
    ],
  },
  {
    id: "governing-law",
    title: "1.15 Governing Law and Disputes",
    paragraphs: [
      "These Terms are governed by the laws of the Islamic Republic of Pakistan. The parties shall first attempt to resolve disputes through good-faith negotiation. Unresolved disputes shall be referred to [arbitration under the Arbitration Act, 1940 / the courts of [City], Pakistan]. Mandatory consumer or data protection rights of users in the UK or EU are not affected.",
    ],
  },
  {
    id: "changes-and-contact",
    title: "1.16 Changes and Contact",
    paragraphs: [
      "We may update these Terms by posting the revised version on our website; material changes will be notified where reasonable. Continued use constitutes acceptance. Contact: [Legal Contact Email] | [Registered Address].",
    ],
  },
];

export const privacySections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "2.1 Who We Are",
    paragraphs: [
      "Strata AI Technologies is the data controller of personal data collected through our website and Services, except where we process data on a Client's behalf as a data processor. Contact for privacy matters: [Data Protection Contact Name / Email]. [UK/EU Representative details, if required: to be inserted.]",
    ],
  },
  {
    id: "data-we-collect",
    title: "2.2 Data We Collect",
    list: [
      "Identity and contact data: name, email, phone number, company, job title.",
      "Transaction data: billing details, invoices, payment status (card details are handled by our payment processors and not stored by us).",
      "Project and client data: materials, source code, datasets, and credentials supplied for the engagement.",
      "Technical data: IP address, device and browser type, pages visited, and usage logs.",
      "Communications: emails, messages, website chats, enquiries, and support requests.",
      "Marketing preferences.",
    ],
  },
  {
    id: "how-and-why",
    title: "2.3 How and Why We Use Data",
    table: {
      headers: ["Purpose", "Legal Basis (UK/EU GDPR)"],
      rows: [
        ["Providing and managing Services and subscriptions", "Performance of a contract"],
        ["Billing, accounting, and tax compliance", "Legal obligation"],
        ["Security, fraud prevention, and service improvement", "Legitimate interests"],
        ["Responding to enquiries", "Legitimate interests / pre-contract steps"],
        ["Marketing communications and non-essential cookies", "Consent (withdrawable at any time)"],
      ],
    },
  },
  {
    id: "client-data-and-ai",
    title: "2.4 Client Data and AI",
    paragraphs: [
      "Where we process Client data in delivering Services, we do so only on the Client's documented instructions and under the Client's responsibility as controller. The Client must ensure it has a lawful basis to share any personal data with us. We do not use Client data to train AI models for other clients without explicit consent. Where third-party AI providers are used, we select providers with appropriate contractual and security safeguards and will disclose their use on request. A data processing agreement is available on request.",
    ],
  },
  {
    id: "sharing-of-data",
    title: "2.5 Sharing of Data",
    paragraphs: [
      "We do not sell personal data. We share it only with (a) service providers such as hosting, cloud, communication, analytics, AI model, and payment providers acting on our instructions; (b) professional advisers; (c) authorities where required by law; and (d) a successor in a business transfer, subject to this Policy.",
    ],
  },
  {
    id: "international-transfers",
    title: "2.6 International Transfers",
    paragraphs: [
      "We operate from Pakistan and serve international clients, so data may be transferred and processed outside your country. For transfers from the UK or EEA, we rely on appropriate safeguards such as Standard Contractual Clauses, the UK International Data Transfer Addendum, adequacy decisions, or your explicit consent where applicable.",
    ],
  },
  {
    id: "retention",
    title: "2.7 Retention",
    paragraphs: [
      "We retain personal data only as long as necessary for the purposes above and to meet legal, tax, and accounting requirements. Client project data is deleted or returned within [90] days after engagement end unless retention is legally required or agreed otherwise.",
    ],
  },
  {
    id: "security",
    title: "2.8 Security",
    paragraphs: [
      "We apply reasonable technical and organisational measures, including access controls, encryption where appropriate, and confidentiality obligations for personnel. No system is completely secure. In the event of a breach affecting personal data, we will notify affected parties and regulators as required by applicable law.",
    ],
  },
  {
    id: "your-rights",
    title: "2.9 Your Rights",
    paragraphs: [
      "Subject to applicable law, including UK GDPR and EU GDPR, you may have the right to access, correct, erase, restrict, or object to processing of your data; to data portability; to withdraw consent; and to lodge a complaint with a supervisory authority (for example, the UK ICO or your EU authority). Users in Pakistan may exercise rights available under applicable Pakistani law. To exercise your rights, contact [Privacy Email]. We will respond within one month, or as required by law.",
    ],
  },
  {
    id: "children",
    title: "2.10 Children",
    paragraphs: [
      "Our Services are not directed at individuals under 18, and we do not knowingly collect their personal data.",
    ],
  },
  {
    id: "third-party-links-and-changes",
    title: "2.11 Third-Party Links and Changes",
    paragraphs: [
      "Our website may link to third-party sites whose privacy practices we do not control. We may update this Policy from time to time; the latest version will be posted on our website with the revised date.",
    ],
  },
];

export const cookieSections: LegalSection[] = [
  {
    id: "what-are-cookies",
    title: "3.1 What Are Cookies",
    paragraphs: [
      'Cookies are small text files stored on your device when you visit our website. We also use similar technologies such as pixels and local storage (together, "cookies").',
    ],
  },
  {
    id: "cookies-we-use",
    title: "3.2 Cookies We Use",
    table: {
      headers: ["Category", "Purpose", "Consent Required"],
      rows: [
        ["Strictly necessary", "Core site functionality, security, load balancing", "No"],
        ["Functional", "Remember preferences and settings", "Yes"],
        [
          "Analytics / performance",
          "Understand how visitors use the site and improve it",
          "Yes",
        ],
        [
          "Marketing / advertising",
          "Measure campaigns and deliver relevant content",
          "Yes",
        ],
      ],
    },
  },
  {
    id: "third-party-cookies",
    title: "3.3 Third-Party Cookies",
    paragraphs: [
      "Some cookies are set by third-party providers such as analytics, embedded content, scheduling, and advertising platforms [list providers, e.g., Google Analytics: to be confirmed]. These providers are responsible for their own cookie practices.",
    ],
  },
  {
    id: "consent-and-control",
    title: "3.4 Consent and Control",
    paragraphs: [
      "Where required by UK GDPR, EU GDPR, and the ePrivacy rules, we obtain your consent before setting non-essential cookies through our cookie banner. You can withdraw or change your choices at any time through our cookie settings [link] or your browser settings. Blocking some cookies may affect site functionality.",
    ],
  },
  {
    id: "updates",
    title: "3.5 Updates",
    paragraphs: [
      "We may update this Policy to reflect changes in technology or law. Further information on how we handle personal data is in our Privacy Policy.",
    ],
  },
];

export const refundSections: LegalSection[] = [
  {
    id: "project-based-services",
    title: "4.1 Project-Based Services",
    list: [
      "Deposits: Initial deposits and milestone payments secure resources and scheduling and are non-refundable once work has commenced, unless the Engagement Document states otherwise.",
      "Cancellation by Client: The Client may cancel in writing at any time. The Client shall pay for all work completed, accepted milestones, and non-recoverable costs incurred up to the cancellation date.",
      "Refunds for unaccepted work: If we fail to deliver agreed work as specified, we will first correct the issue within a reasonable period. If it cannot be remedied, a partial or full refund of fees for the affected, undelivered portion may be provided at our discretion, acting reasonably.",
      "Completed and accepted deliverables are non-refundable. Change requests outside the agreed scope are charged separately.",
    ],
  },
  {
    id: "subscriptions",
    title: "4.2 Subscriptions",
    list: [
      "Cancellation: You may cancel at any time by written notice to [Billing Email] or through your account at least [7] days before the next renewal date. Access continues until the end of the paid period.",
      "No pro-rata refunds: Fees for the current monthly or yearly period are non-refundable, except where required by law.",
      "Yearly plans: A refund request made within [7] days of the initial purchase or first renewal may be considered, provided the Services have not been substantially used.",
      "Non-payment: Failed payments may result in suspension and later termination.",
    ],
  },
  {
    id: "digital-products",
    title: "4.3 Digital Products",
    paragraphs: [
      "Due to their nature, digital products and licence keys are non-refundable once delivered or accessed, except where they are materially defective or not as described and we are unable to correct the defect within a reasonable time.",
    ],
  },
  {
    id: "third-party-costs",
    title: "4.4 Third-Party Costs",
    paragraphs: [
      "Third-party costs (such as domains, hosting, API usage, licences, and app store fees) are non-refundable once incurred.",
    ],
  },
  {
    id: "refund-process",
    title: "4.5 Refund Process",
    paragraphs: [
      "Refund requests must be sent to [Billing Email] with the invoice number and reason within [14] days of the issue arising. We will respond within [7] business days. Approved refunds are paid through the original payment method, or by bank transfer, within [14] business days, less applicable bank or processing charges.",
    ],
  },
  {
    id: "chargebacks",
    title: "4.6 Chargebacks and Statutory Rights",
    paragraphs: [
      "Please contact us before initiating a chargeback so we can resolve the matter. Nothing in this Policy limits rights that cannot be excluded under applicable consumer protection laws.",
    ],
  },
];

export const disclaimerSections: LegalSection[] = [
  {
    id: "general-information",
    title: "5.1 General Information",
    paragraphs: [
      "Information on our website and in our materials is provided for general informational purposes only. While we strive for accuracy, we make no representation or warranty as to completeness, reliability, or suitability, and content may change without notice.",
    ],
  },
  {
    id: "ai-outputs",
    title: "5.2 AI Outputs",
    paragraphs: [
      "AI technologies, including Agentic AI systems, operate on probabilistic models and may produce errors, inaccuracies, bias, or unexpected behaviour. AI outputs and automated actions should be reviewed by qualified humans before being relied on. Strata AI is not responsible for decisions made or actions taken based on AI outputs.",
    ],
  },
  {
    id: "no-professional-advice",
    title: "5.3 No Professional Advice",
    paragraphs: [
      "Nothing on our website or in our Services constitutes legal, financial, medical, tax, or other regulated professional advice. Clients are responsible for ensuring their products and use of our deliverables comply with laws and regulations applicable to them, including sector-specific and AI-related rules.",
    ],
  },
  {
    id: "no-guarantee-of-results",
    title: "5.4 No Guarantee of Results",
    paragraphs: [
      "We do not guarantee specific business results, revenue, performance, search rankings, user growth, or app store approval.",
    ],
  },
  {
    id: "third-party-services-and-links",
    title: "5.5 Third-Party Services and Links",
    paragraphs: [
      "We are not responsible for the content, availability, security, or policies of third-party platforms, tools, APIs, or websites that we use, integrate with, or link to.",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "5.6 Limitation of Liability",
    paragraphs: [
      "To the fullest extent permitted by law, Strata AI Technologies shall not be liable for any loss or damage arising from the use of, or inability to use, our website, Services, or digital products, subject to the limitations set out in our Terms & Conditions.",
    ],
  },
];
