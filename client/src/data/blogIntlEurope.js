// Europe and global buyer blogs (Dec 2026). Same shape as blog.js / blogGeo.js.
// Inline links use [label](url) syntax; internal paths start with "/".
export const intlEuropeBlogPosts = [
  {
    slug: 'gdpr-compliant-app-development-checklist',
    title: 'GDPR-Compliant App Development: A Practical Checklist',
    description:
      'A GDPR-compliant app development checklist for 2026: lawful basis, privacy by design, processor contracts, consent, rights requests, breaches and DPIAs.',
    keywords: [
      'GDPR compliant app development checklist',
      'GDPR app development Europe',
      'privacy by design app development',
      'GDPR software development company',
    ],
    category: 'Europe',
    author: 'Shansofts Team',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-11',
    readTime: '10 min read',
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Product team reviewing a data flow diagram for a European mobile app on a whiteboard',
    imageCaption: 'Map personal data flows before the first sprint, not after the launch.',
    excerpt:
      'GDPR shapes how an app collects, stores and shares personal data. Use this checklist to turn the regulation into backlog items your team can actually build.',
    faqs: [
      {
        q: 'What does GDPR mean for app developers?',
        a: 'Apps that process personal data of people in the EU must meet the GDPR principles, document a lawful basis, protect data by design and default, and support rights such as access and erasure. Developers implement many of these duties in code and configuration.',
      },
      {
        q: 'Do I need a DPIA for my app?',
        a: 'A data protection impact assessment is required when processing is likely to result in a high risk, for example large-scale profiling, sensitive data or new technology. Many consumer apps with behavioural analytics should run one before launch.',
      },
      {
        q: 'How do analytics and SDKs affect GDPR compliance?',
        a: 'Third-party SDKs can transfer personal data outside the EU and set identifiers on devices. Map every SDK, check its data processing terms and transfer mechanism, and gate non-essential tracking behind consent.',
      },
      {
        q: 'What are the GDPR fine limits?',
        a: 'Article 83 sets the higher tier at up to €20 million or 4% of worldwide annual turnover, whichever is higher, for serious infringements such as breaches of basic principles or data subject rights.',
      },
    ],
    content: [
      {
        type: 'p',
        text: 'A GDPR-compliant app is one that has a documented lawful basis for each use of personal data, collects only what it needs, protects data by design and default, and can answer access, correction and deletion requests. Compliance is mostly an engineering and product discipline, and it is cheapest when it is built into the first release.',
      },
      {
        type: 'p',
        text: 'This checklist is for European founders, product owners and developers building consumer or business apps that handle personal data. It covers the decisions that shape architecture and backlog, not only legal wording. For European delivery support, see the [Europe market page](/europe) and our [custom software services](/services/custom-software).',
      },
      {
        type: 'h2',
        text: 'Step 1: Map personal data before you design screens',
      },
      {
        type: 'p',
        text: 'Create a data inventory listing each data field, where it is collected, why, where it is stored, who can access it, how long it is kept and which processors receive it. This becomes the source for your privacy notice, your records of processing and your deletion jobs. Keep it in version control next to the code.',
      },
      {
        type: 'h2',
        text: 'Step 2: Lawful basis and consent done properly',
      },
      {
        type: 'table',
        caption: 'Common app features and the usual lawful basis to check',
        headers: ['Feature', 'Typical lawful basis', 'Engineering consequence'],
        rows: [
          ['Account creation and login', 'Contract or legitimate interests', 'Minimal fields, clear purpose text'],
          ['Marketing emails', 'Consent (and ePrivacy rules)', 'Opt-in records, one-click withdrawal'],
          ['Analytics and advertising identifiers', 'Consent for non-essential cookies and SDKs', 'Consent gate before SDK initialisation'],
          ['Fraud prevention', 'Legitimate interests, documented balancing test', 'Log retention limits and access restrictions'],
          ['Health or biometric data', 'Special category rules under Article 9', 'Explicit consent or other exception, plus stronger safeguards'],
        ],
      },
      {
        type: 'h2',
        text: 'Step 3: Privacy by design and default in the codebase',
      },
      {
        type: 'ul',
        items: [
          'Pseudonymise or encrypt sensitive fields at rest, with keys managed outside application code',
          'Enforce role-based access and log access to personal data',
          'Default new accounts to the most privacy-protective settings',
          'Set retention periods per data category and automate deletion or anonymisation',
          'Separate production personal data from staging and test environments',
          'Review dependencies and SDKs as part of each release, not only at launch',
        ],
      },
      {
        type: 'h2',
        text: 'Step 4: Processors, transfers and vendor contracts',
      },
      {
        type: 'p',
        text: 'Cloud hosts, email providers, crash reporting, analytics and customer messaging tools usually act as processors. Article 28 requires a contract with specific terms. If data leaves the EEA, check the transfer mechanism and any supplementary measures. Keep a vendor register that links each processor to its contract and data categories.',
      },
      {
        type: 'h2',
        text: 'Step 5: Rights requests and breach readiness',
      },
      {
        type: 'ol',
        items: [
          'Build an export endpoint or admin tool that returns a person’s data in a usable format.',
          'Implement deletion that also covers backups within a documented retention window.',
          'Write a breach playbook: detection, triage, containment and notifying the supervisory authority within 72 hours where required by Article 33.',
          'Test the playbook with a tabletop exercise before your first real incident.',
        ],
      },
      {
        type: 'h2',
        text: 'When you need a DPIA',
      },
      {
        type: 'p',
        text: 'Run a data protection impact assessment before building features that involve large-scale profiling, automated decisions with legal or similar effects, sensitive data, or systematic monitoring of public areas. Record the risks, the mitigations and the residual risk. The output often drives design decisions such as on-device processing, shorter retention or opt-in features.',
      },
      {
        type: 'h2',
        text: 'Questions to ask your development partner',
      },
      {
        type: 'ul',
        items: [
          'Can you show a sample data inventory and records of processing for a similar app?',
          'How do you gate SDKs behind consent and test that the gate works?',
          'Where are backups stored, and how do you delete a person’s data from them?',
          'Who signs processor agreements on the vendor side?',
        ],
      },
      {
        type: 'h2',
        text: 'Where Shansofts fits',
      },
      {
        type: 'p',
        text: 'Shansofts builds web and mobile apps with privacy controls in the backlog from sprint one: consent management, role-based access, audit logs and retention jobs. We will help document data flows for your DPO or counsel, but legal interpretation remains with your qualified advisers.',
      },
      {
        "type": "h2",
        "text": "How to write a lawful basis register"
      },
      {
        "type": "p",
        "text": "A lawful basis register lists each processing activity in your app, the Article 6 basis you rely on, any Article 9 condition needed for special category data, and the evidence behind it. For consent, store who consented, when, to which version of the notice and how to withdraw. For legitimate interests, record the balancing test. Treat the register as a development artefact: when a feature changes what data is used, the register is updated in the same pull request."
      },
      {
        "type": "table",
        "caption": "Example register entries for an app",
        "headers": [
          "Activity",
          "Basis",
          "Evidence to keep"
        ],
        "rows": [
          [
            "Account login",
            "Contract (Article 6(1)(b))",
            "Terms version and sign-up flow"
          ],
          [
            "Push notifications",
            "Consent",
            "Opt-in timestamp and withdrawal log"
          ],
          [
            "Crash reporting",
            "Legitimate interests",
            "Balancing test and data minimisation settings"
          ],
          [
            "Personalised offers",
            "Consent, where ePrivacy rules require it",
            "Consent banner configuration and records"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Designing deletion that really works"
      },
      {
        "type": "p",
        "text": "Deletion is harder than it sounds. Personal data can live in databases, search indexes, analytics events, support tickets, logs and backups. Design a deletion service that removes or pseudonymises data in each store, records the job, and handles backups by expiry rather than pretending they can be edited. Test deletion end to end on staging with a realistic test account."
      },
      {
        "type": "h2",
        "text": "Logging without collecting too much"
      },
      {
        "type": "p",
        "text": "Logs are one of the most common GDPR surprises. Application logs often capture email addresses, IP addresses and request bodies. Set a logging policy that redacts personal fields by default, sets retention periods and restricts access. Error tracking tools should receive only the context needed to fix a bug."
      },
      {
        "type": "p",
        "text": "For the regulatory text, see [Regulation (EU) 2016/679 on EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng). For European delivery context, see our [Europe market page](/europe)."
      },
      {
        "type": "h2",
        "text": "Children and vulnerable users"
      },
      {
        "type": "p",
        "text": "If your app may be used by children, the GDPR requires particular care with consent, transparency and profiling. The information you provide must be understandable to the age group concerned, and default settings should favour privacy. Where profiling or advertising could affect children, treat it as a high-risk activity that calls for a DPIA. Age gates are not a substitute for a careful design, so test how the app behaves for an underage user before launch."
      },
      {
        "type": "p",
        "text": "Record the design decisions you made about young users, because regulators and app stores both ask about them."
      },
      {
        type: 'cta',
        text: 'Building an app that processes EU personal data?',
        href: '/contact',
        label: 'Discuss a privacy-first build',
      },
      {
        type: 'sources',
        title: 'Sources',
        items: [
          { label: 'Regulation (EU) 2016/679 (GDPR) on EUR-Lex', href: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng' },
          { label: 'European Data Protection Board', href: 'https://www.edpb.europa.eu/' },
          { label: 'European Commission: Data protection', href: 'https://commission.europa.eu/law/law-topic/data-protection_en' },
        ],
      },
    ],
  },
  {
    slug: 'eu-ai-act-what-software-teams-must-do',
    title: 'EU AI Act: What Software Teams Must Do in 2026',
    description:
      'What software teams must do under the EU AI Act in 2026: risk tiers, AI literacy, Article 50 transparency from August 2026 and the revised high-risk dates.',
    keywords: [
      'EU AI Act software teams',
      'EU AI Act compliance for developers',
      'EU AI Act obligations 2026',
      'AI Act high-risk systems',
    ],
    category: 'Europe',
    author: 'Shansofts Team',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-14',
    readTime: '10 min read',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Engineer reviewing an AI model evaluation dashboard on a laptop',
    imageCaption: 'Classify each AI feature by risk before you write the first prompt.',
    excerpt:
      'The EU AI Act is now applying in stages, and the high-risk dates have moved. Here is what software teams must do now, and what can wait for 2027 and 2028.',
    faqs: [
      {
        q: 'Does the EU AI Act apply to my software company outside the EU?',
        a: 'It can. The AI Act applies to providers placing AI systems on the EU market and to deployers located in the EU, and it can reach non-EU providers whose outputs are used in the Union. Check your EU customers and where outputs are used.',
      },
      {
        q: 'What is AI literacy and when did it start?',
        a: 'Article 4 requires providers and deployers to take measures to ensure sufficient AI literacy among staff who operate or use AI systems. It has applied since February 2025.',
      },
      {
        q: 'When do the transparency duties apply?',
        a: 'Article 50 transparency obligations apply from 2 August 2026, including telling people they are interacting with an AI system and labelling certain AI-generated content. Check specific transitional rules for systems already on the market.',
      },
      {
        q: 'When do high-risk obligations apply now?',
        a: 'After the AI Omnibus, the Commission says Annex III high-risk obligations apply from 2 December 2027 and Annex I product-embedded obligations from 2 August 2028. Use the time to classify systems and build evidence.',
      },
    ],
    content: [
      {
        type: 'p',
        text: 'The EU AI Act classifies AI systems by risk. Some practices are banned, high-risk systems face strict requirements, and systems with specific transparency needs must disclose AI use. Most software teams today need to classify features, meet AI literacy and transparency duties, and document their decisions. Full high-risk obligations now start in late 2027 for most use cases.',
      },
      {
        type: 'p',
        text: 'This guide is for European and international software teams that build or deploy AI features. It is not legal advice; it helps product and engineering leads turn the Act into classification and backlog tasks. For AI product delivery, see [AI solutions](/services/ai-solutions) and the [Europe market page](/europe).',
      },
      {
        type: 'h2',
        text: 'Key dates software teams should know',
      },
      {
        type: 'table',
        caption: 'EU AI Act application dates as published by the European Commission',
        headers: ['Milestone', 'Date', 'What it means for you'],
        rows: [
          ['Prohibited practices apply', 'February 2025', 'Do not build banned uses such as certain manipulative or social scoring systems'],
          ['AI literacy duty (Article 4)', 'February 2025', 'Train staff who operate or use AI systems'],
          ['General-purpose AI rules', 'August 2025', 'Obligations for model providers, relevant if you fine-tune or distribute models'],
          ['Transparency rules (Article 50)', 'August 2026', 'Disclose AI interaction and label certain generated content'],
          ['Annex III high-risk systems', '2 December 2027', 'Risk management, data governance, logging, human oversight'],
          ['Annex I product-embedded high-risk', '2 August 2028', 'Applies where AI is part of regulated products'],
        ],
      },
      {
        type: 'h2',
        text: 'Step 1: Classify every AI feature',
      },
      {
        type: 'p',
        text: 'Create an inventory of AI features: chatbots, recommendation engines, document extraction, scoring, biometric checks and code assistants used in delivery. For each one, record the purpose, users, data inputs and whether it affects people’s access to jobs, credit, education, essential services or safety. That classification decides which duties apply.',
      },
      {
        type: 'h2',
        text: 'Step 2: Meet the duties that already apply',
      },
      {
        type: 'ul',
        items: [
          'Train staff on AI literacy and document the training',
          'Confirm no feature falls into a prohibited practice',
          'Tell users when they are interacting with an AI system, unless it is obvious from context',
          'Label synthetic audio, image or video content where Article 50 requires it',
          'Keep records of model versions, prompts, evaluations and human review processes',
        ],
      },
      {
        type: 'h2',
        text: 'Step 3: Prepare for high-risk obligations in 2027',
      },
      {
        type: 'p',
        text: 'For high-risk systems, the Act expects a risk management system, data governance, technical documentation, logging, accuracy and robustness testing, human oversight and conformity assessment where required. Teams that start with evaluation datasets, audit logs and model cards will find these requirements far easier to meet than teams retrofitting them after launch.',
      },
      {
        type: 'h2',
        text: 'How to manage AI in your SDLC',
      },
      {
        type: 'ol',
        items: [
          'Add AI feature classification to the product intake form.',
          'Require an evaluation set and acceptance metrics before a feature ships.',
          'Log model and prompt versions alongside application releases.',
          'Review third-party model terms, data use and hosting location.',
          'Assign an owner for AI incidents, including user complaints and model failures.',
        ],
      },
      {
        type: 'h2',
        text: 'What the fine levels mean for planning',
      },
      {
        type: 'p',
        text: 'Article 99 sets the highest fines, up to €35 million or 7% of worldwide annual turnover, for prohibited practices. Other infringements carry lower caps. The practical lesson is to resolve classification early, because redesigning a feature after the fact is far more expensive than documenting it in the first sprint.',
      },
      {
        type: 'h2',
        text: 'Questions to put to any AI vendor or partner',
      },
      {
        type: 'ul',
        items: [
          'Which AI features do you classify as high-risk, and why?',
          'Where is training and inference data stored, and is it used to train third-party models?',
          'How do you evidence human oversight and handle contested outputs?',
          'Can you provide an evaluation report for the feature we are buying?',
        ],
      },
      {
        type: 'h2',
        text: 'Where Shansofts fits',
      },
      {
        type: 'p',
        text: 'Shansofts builds AI features for business software with evaluation sets, guardrails, logging and human review as default delivery items. We help clients classify features and document them, and we bring counsel in for regulatory interpretation where the risk is high.',
      },
      {
        "type": "h2",
        "text": "How to classify a feature in practice"
      },
      {
        "type": "p",
        "text": "Classification starts with the purpose and context of use, not the model. A text summariser that drafts internal meeting notes has a very different risk profile from a model that ranks job applicants or assesses eligibility for a service. Ask four questions: what output the feature produces, who is affected, whether the output influences a consequential decision, and whether the feature sits inside a regulated product. Record the answers in the product file so the reasoning survives staff changes."
      },
      {
        "type": "h2",
        "text": "What good evidence looks like for AI features"
      },
      {
        "type": "ul",
        "items": [
          "Evaluation sets with expected outputs, including edge cases and known failure modes",
          "Versioned prompts, model identifiers and configuration stored with each release",
          "Logs of inputs and outputs, with personal data minimised and retention set",
          "Human review rules for high-impact outputs, with a record of overrides"
        ]
      },
      {
        "type": "p",
        "text": "These artefacts are useful far beyond the AI Act. They make model updates safer, help with incident investigation and give sales teams concrete answers when customers ask how a feature works."
      },
      {
        "type": "h2",
        "text": "Working with third-party models and APIs"
      },
      {
        "type": "p",
        "text": "Most teams use third-party foundation models. The provider has its own obligations, but you still need to know what the model is used for, what data is sent, whether inputs are used for training and where processing happens. Put these answers in your vendor register and review them when terms change. If you fine-tune or distribute a model, the general-purpose AI obligations may also apply, so check your role early."
      },
      {
        "type": "p",
        "text": "For how our team builds AI features with evaluation and logging included, see [AI solutions](/services/ai-solutions)."
      },
      {
        "type": "h2",
        "text": "Transparency for chatbots and generated content"
      },
      {
        "type": "p",
        "text": "The transparency rules are the part most product teams will touch first. If a person interacts with an AI system, they should be told that, unless it is obvious from the context. Where AI generates or manipulates content such as images, audio or video that could be mistaken for authentic material, the output needs appropriate labelling. Design the disclosure into the interface, with clear copy and a consistent place for it, rather than adding a footnote at the end of a release."
      },
      {
        "type": "p",
        "text": "Check the exact Article 50 wording and any transitional rules for systems already on the market before you finalise the design."
      },
      {
        type: 'cta',
        text: 'Planning AI features for EU users?',
        href: '/services/ai-solutions',
        label: 'Explore AI solutions',
      },
      {
        type: 'sources',
        title: 'Sources',
        items: [
          { label: 'European Commission: Regulatory framework for AI', href: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai' },
          { label: 'Regulation (EU) 2024/1689 (AI Act) on EUR-Lex', href: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng' },
        ],
      },
    ],
  },
  {
    slug: 'european-accessibility-act-website-compliance',
    title: 'European Accessibility Act: Website Compliance Guide (2026)',
    description:
      'How the European Accessibility Act applies to EU websites and ecommerce in 2026: scope, the June 2025 start, WCAG and EN 301 549, and statements.',
    keywords: [
      'European Accessibility Act website compliance',
      'EAA ecommerce compliance',
      'EAA WCAG 2.1 AA',
      'accessibility statement EU website',
    ],
    category: 'Europe',
    author: 'Shansofts Team',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    readTime: '9 min read',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Designer testing keyboard navigation and focus states on a web checkout page',
    imageCaption: 'Accessibility is easier to build in than to retrofit onto a finished checkout.',
    excerpt:
      'The European Accessibility Act has applied since 28 June 2025 to many consumer-facing services, including ecommerce. Here is how to check your site and what to fix first.',
    faqs: [
      {
        q: 'Does the European Accessibility Act apply to my website?',
        a: 'It applies to certain services, including ecommerce services offered to consumers in the EU, from 28 June 2025. Services sold only to businesses are generally outside the scope. Check your customer base and any national transposition rules.',
      },
      {
        q: 'Which technical standard should I aim for?',
        a: 'The Directive refers to the accessibility requirements in its annex. Most teams use EN 301 549, which maps to WCAG 2.1 Level AA for web content. Test against WCAG 2.2 AA as well, because it is the current W3C recommendation.',
      },
      {
        q: 'Is there a microenterprise exemption?',
        a: 'Yes, for services. Microenterprises that provide services, meaning fewer than 10 employees and annual turnover or balance sheet total of €2 million or less, are exempt from the Directive’s service requirements. Microenterprises that make products are not exempt. Confirm your status each year.',
      },
      {
        q: 'Is an accessibility widget enough to comply?',
        a: 'No. Overlay widgets do not replace accessible code, content and testing. They can add friction for assistive technology users, so fix the underlying templates instead.',
      },
    ],
    content: [
      {
        type: 'p',
        text: 'The European Accessibility Act (Directive (EU) 2019/882) requires many consumer products and services to meet accessibility requirements, and it applies to e-commerce services from 28 June 2025. For websites, that means checkout, product discovery, account pages and key content must be perceivable, operable, understandable and robust. Document your approach and publish an accessibility statement.',
      },
      {
        type: 'p',
        text: 'This guide is for ecommerce operators, product owners and agencies serving EU consumers. It explains scope, the technical baseline and a practical fix order. For build support, see [web development services](/services/web-development), [UI/UX design](/services/ui-ux-design) and the [Europe market page](/europe).',
      },
      {
        type: 'h2',
        text: 'Does your site fall within scope?',
      },
      {
        type: 'p',
        text: 'The Directive covers e-commerce services provided to consumers. A store that sells to EU consumers is likely in scope, even if the company is based outside the EU. B2B-only services are generally outside the Directive, but many businesses sell to both audiences and should treat the consumer side as in scope. Microenterprises have a limited exemption, so check the thresholds carefully.',
      },
      {
        type: 'h2',
        text: 'The technical baseline: EN 301 549 and WCAG',
      },
      {
        type: 'p',
        text: 'EN 301 549 is the harmonised European standard for ICT accessibility, and its web requirements align with WCAG. WCAG 2.2 Level AA is the current W3C recommendation and the practical target for most teams, with WCAG 2.1 AA as the minimum reference. Test the checkout flow with keyboard-only navigation, screen readers and zoomed layouts, not only with automated scanners.',
      },
      {
        type: 'h2',
        text: 'Priority fixes for an ecommerce site',
      },
      {
        type: 'table',
        caption: 'Accessibility fix order for an ecommerce checkout',
        headers: ['Area', 'Common failure', 'Fix'],
        rows: [
          ['Forms', 'Labels missing or placeholder-only, errors not announced', 'Visible labels, programmatic errors, clear instructions'],
          ['Navigation', 'Mega menus that cannot be used by keyboard', 'Focus management, skip links, Escape to close'],
          ['Product images', 'Empty or decorative alt text on meaningful images', 'Descriptive alt text for product detail'],
          ['Colour and contrast', 'Light grey text on white, low-contrast buttons', 'Meet contrast thresholds and test with real palettes'],
          ['Payment and cart', 'Time limits without warning, unclear focus', 'Extend or warn on timeouts, visible focus rings'],
        ],
      },
      {
        type: 'h2',
        text: 'Accessibility statement and records',
      },
      {
        type: 'p',
        text: 'Publish a clear accessibility statement describing conformance status, known limitations, feedback routes and enforcement contacts. Keep dated audit records and remediation logs. Enforcement is handled nationally, so keep the evidence in a form you can share quickly with a regulator or a corporate customer.',
      },
      {
        type: 'h2',
        text: 'A 60-day plan for an EU ecommerce store',
      },
      {
        type: 'ol',
        items: [
          'Week 1-2: audit checkout, account and product pages with keyboard and screen reader tests.',
          'Week 3-6: fix forms, focus order, error handling and colour contrast on shared templates.',
          'Week 7-8: retest, publish the accessibility statement and add accessibility to the release checklist.',
          'Ongoing: add accessibility acceptance criteria to every new component or feature.',
        ],
      },
      {
        type: 'h2',
        text: 'Why accessibility belongs in the design system',
      },
      {
        type: 'p',
        text: 'Most EU ecommerce failures repeat across pages because a shared component is wrong. Fixing a button, form field or modal once in the design system is far cheaper than patching hundreds of pages. Put accessible components, tokens and focus styles in the library and test them in CI with automated checks plus manual reviews.',
      },
      {
        type: 'h2',
        text: 'Where Shansofts fits',
      },
      {
        type: 'p',
        text: 'Shansofts designs and builds ecommerce and web applications with accessibility checks in the definition of done: semantic markup, keyboard support, contrast-tested palettes and an accessibility statement drafted with the client. We recommend an independent audit before publication for regulated or high-volume stores.',
      },
      {
        "type": "h2",
        "text": "What counts as an e-commerce service?"
      },
      {
        "type": "p",
        "text": "The Directive covers services offered to consumers through websites and apps, including online sales, account management and the checkout journey. Product discovery, search, cart, payment, order tracking and customer support are all part of the service a shopper uses, so each needs to be accessible. Informational pages can also fall inside the same service when customers reach them on the path to purchase."
      },
      {
        "type": "h2",
        "text": "A practical testing routine"
      },
      {
        "type": "ol",
        "items": [
          "Run an automated scan on key templates, then fix the issues it finds in shared components.",
          "Complete checkout using only a keyboard, checking focus order and visible focus.",
          "Test the main flows with at least one screen reader and one voice control tool.",
          "Zoom the page to 200 percent and check that content and controls remain usable.",
          "Review error messages, timeouts and cookie banners for clarity and focus handling."
        ]
      },
      {
        "type": "p",
        "text": "Automated tools catch many issues but not all. Manual testing on real flows is what confirms that the store can actually be used."
      },
      {
        "type": "h2",
        "text": "Writing the accessibility statement"
      },
      {
        "type": "p",
        "text": "The statement should say which parts of the site conform, which parts do not and why, what you are doing about it, and how a customer can report a problem or request an accessible format. Keep it specific and dated, and link it from the footer of every page. A generic statement with no test evidence behind it is easy to challenge."
      },
      {
        "type": "p",
        "text": "For the full legal text, see [Directive (EU) 2019/882 on EUR-Lex](https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng). For design and build support, see [UI/UX design](/services/ui-ux-design)."
      },
      {
        "type": "h2",
        "text": "Common mistakes that cause complaints"
      },
      {
        "type": "p",
        "text": "Most accessibility complaints come from a small set of repeated faults: missing form labels, images without useful text, custom widgets that trap keyboard focus, and colour choices that fail contrast on sale badges. Each fault is simple to fix on a shared template. The expensive part is discovering them after the store has been live for a year, because every page inherits the same problem."
      },
      {
        "type": "p",
        "text": "Keep a short list of recurring issues and check that each new campaign page avoids them before publication. A checklist attached to the content workflow is usually enough."
      },
      {
        "type": "h2",
        "text": "Keeping compliance after launch"
      },
      {
        "type": "p",
        "text": "Compliance is not a one-off project. Each new product page, promotion, payment option and third-party widget can introduce a fault. Assign an owner for accessibility, add a short accessibility check to the release process and retest the core checkout flow after every significant change. Log every issue found and every fix, because that record is the evidence you will need if a customer or authority asks what you did."
      },
      {
        type: 'cta',
        text: 'Need an accessibility review of your store or site?',
        href: '/services/ecommerce',
        label: 'See ecommerce services',
      },
      {
        type: 'sources',
        title: 'Sources',
        items: [
          { label: 'Directive (EU) 2019/882 (European Accessibility Act) on EUR-Lex', href: 'https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng' },
          { label: 'European Commission: European Accessibility Act', href: 'https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en' },
          { label: 'W3C: Web Content Accessibility Guidelines 2.2', href: 'https://www.w3.org/TR/WCAG22/' },
        ],
      },
    ],
  },
  {
    slug: 'nearshore-vs-offshore-software-development-guide',
    title: 'Nearshore vs Offshore Software Development: 2026 Guide',
    description:
      'Nearshore vs offshore software development in 2026: time zone overlap for UK, Europe, US and Australia, rates by region, delivery risk and how to choose.',
    keywords: [
      'nearshore vs offshore software development',
      'nearshore software development Europe',
      'offshore development time zones',
      'nearshore development team UK',
    ],
    category: 'Buying Guide',
    author: 'Shansofts Team',
    publishedAt: '2026-12-21',
    updatedAt: '2026-12-21',
    readTime: '10 min read',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Distributed software team in video call with colleagues across several time zones',
    imageCaption: 'Time zone overlap is a delivery feature. Plan the hours you need before choosing a region.',
    excerpt:
      'Nearshore means a nearby country with good overlap. Offshore means a distant one with a bigger rate gap. Here is how to choose between them for your team.',
    faqs: [
      {
        q: 'What is the difference between nearshore and offshore software development?',
        a: 'Nearshore uses a partner in a neighbouring or close time zone, such as Eastern Europe for Western Europe or Latin America for the US. Offshore uses a partner in a distant region, such as South or Southeast Asia for Europe or the US.',
      },
      {
        q: 'Is offshore always cheaper than nearshore?',
        a: 'Day rates are usually lower offshore, but total cost also depends on overlap, rework, management time and quality. Compare total cost over a full release cycle, not hourly rates alone.',
      },
      {
        q: 'How much time zone overlap do I need?',
        a: 'Most teams need a daily window for stand-ups, reviews and decisions. Four to six shared working hours is common for product teams. Teams with very little overlap need strong written handovers and asynchronous review.',
      },
      {
        q: 'How do I reduce risk when working with an offshore or nearshore team?',
        a: 'Own the repositories and cloud accounts, require pull request reviews, insist on staging demos, document architecture decisions and tie payments to accepted milestones.',
      },
    ],
    content: [
      {
        type: 'p',
        text: 'Nearshore software development uses a partner in a neighbouring or close time zone, while offshore uses a partner in a distant region. Nearshore usually wins on overlap and communication for European, UK and US buyers. Offshore usually wins on day rate for well-specified work. The right choice depends on how much daily collaboration your product needs.',
      },
      {
        type: 'p',
        text: 'This guide compares the two models for European, UK, US and Australian buyers. It focuses on time zones, rate context, delivery risk and a decision checklist. For delivery models Shansofts offers, see [custom software](/services/custom-software) and the [Europe market page](/europe).',
      },
      {
        type: 'h2',
        text: 'Time zones: the hours that decide the model',
      },
      {
        type: 'table',
        caption: 'Approximate overlap for common buyer and partner locations',
        headers: ['Buyer', 'Nearshore region', 'Offshore region'],
        rows: [
          ['UK (GMT/BST)', 'Central and Eastern Europe: 0 to 2 hours difference', 'South Asia: about 4.5 to 5.5 hours; Southeast Asia: 6 to 8 hours'],
          ['Central Europe (CET)', 'Eastern Europe and Turkey: 0 to 2 hours', 'South Asia: about 3.5 to 4.5 hours'],
          ['US East Coast', 'Latin America: 0 to 3 hours', 'South Asia: about 9.5 to 10.5 hours'],
          ['Australia east (AEST/AEDT)', 'Southeast Asia: 2 to 3 hours', 'Eastern Europe: 8 to 10 hours'],
        ],
      },
      {
        type: 'p',
        text: 'Offsets vary with daylight saving and location. Confirm the working windows each team will actually use before you compare proposals.',
      },
      {
        type: 'h2',
        text: 'Rates: directional, not a rate card',
      },
      {
        type: 'p',
        text: 'Vendor-published senior rates in 2026 cluster lower for Asia than for Europe, with Latin America and Eastern Europe in between. One commonly cited European vendor benchmark puts senior blended rates around USD 64 to 76 an hour, against roughly USD 31 to 41 in Asia. These figures are marketing data, not salary statistics. Eurostat measures whole-economy labour cost, which varies widely between member states, so use it as context only. Ask every vendor for its rate, its utilisation assumptions and the seniority mix.',
      },
      {
        type: 'h2',
        text: 'Where each model wins',
      },
      {
        type: 'ul',
        items: [
          'Nearshore: product discovery, frequent demos, complex domain workshops and fixed releases with tight timelines',
          'Offshore: well-specified build work, large backlogs of similar screens, maintenance and testing at scale',
          'Hybrid: a nearshore product lead with an offshore delivery pod for defined modules',
        ],
      },
      {
        type: 'h2',
        text: 'Risk checks before you sign',
      },
      {
        type: 'ol',
        items: [
          'Who owns the code, repositories, cloud accounts, app store accounts and domains?',
          'Who reviews pull requests on the vendor side, and how many senior engineers are named?',
          'What are the handover tests and documentation standards for the final milestone?',
          'Which security controls apply: MFA, secrets management, least-privilege access and audit logs?',
          'Is data protection compliant with your obligations, including processor contracts and transfer mechanisms?',
        ],
      },
      {
        type: 'h2',
        text: 'Management overhead: the hidden line item',
      },
      {
        type: 'p',
        text: 'Every distributed model needs product management time. A distant team with almost no overlap can require a daily written review, a shared board and a weekly demo, which costs your staff hours. Price that time into the comparison, or the cheaper rate may cost more in the end.',
      },
      {
        type: 'h2',
        text: 'A decision checklist for your next project',
      },
      {
        type: 'ul',
        items: [
          'Pick the overlap hours you need each day and test the partner’s availability in them',
          'Estimate the decisions per week that need live conversation',
          'Compare total cost over 12 months, including your management time and rework',
          'Run a paid two-week pilot before committing to a long contract',
        ],
      },
      {
        type: 'h2',
        text: 'Where Shansofts fits',
      },
      {
        type: 'p',
        text: 'Shansofts is remote-first and serves USA, UK, Australian, European and UAE clients. We typically structure teams for strong overlap with the client’s working day, written scope, visible sprints and client-owned repositories and cloud accounts. If a fixed-scope build from a more distant region suits your plan better, we will say so.',
      },
      {
        "type": "h2",
        "text": "Which model suits which kind of work?"
      },
      {
        "type": "table",
        "caption": "Work type and the best-fit delivery model",
        "headers": [
          "Work type",
          "Nearshore fit",
          "Offshore fit"
        ],
        "rows": [
          [
            "Discovery and product strategy",
            "Strong: overlap for workshops and fast decisions",
            "Weaker: slow feedback loops and unclear ownership"
          ],
          [
            "Feature build with clear specs",
            "Strong, with weekly demos",
            "Strong, if acceptance tests are clear"
          ],
          [
            "Maintenance and bug fixing",
            "Good when response time matters",
            "Good for backlog volume, with agreed service levels"
          ],
          [
            "Security-sensitive or regulated work",
            "Often preferred for legal and time zone reasons",
            "Possible, with strict controls and audits"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "How to run a two-week pilot"
      },
      {
        "type": "ol",
        "items": [
          "Choose one bounded feature with clear acceptance criteria and a real user need.",
          "Agree on working hours, the overlap window and an escalation contact.",
          "Require a daily written update and a weekly demo on staging.",
          "Measure cycle time, defect rate and the hours your team spent managing the pilot.",
          "Decide on the full engagement only after reviewing those numbers together."
        ]
      },
      {
        "type": "h2",
        "text": "Hybrid teams: the model many buyers end up with"
      },
      {
        "type": "p",
        "text": "A common setup is a nearshore product lead and architect who sit inside your overlap hours, paired with a delivery pod that handles defined modules. The lead owns requirements and reviews, while the pod builds and tests. This keeps decision speed high and lowers the cost of volume work. It works best when the lead has real authority over scope and the pod has a clear definition of done."
      },
      {
        "type": "p",
        "text": "For how Shansofts structures remote delivery for UK, European, Australian and US clients, see our [Europe market page](/europe) and [custom software services](/services/custom-software)."
      },
      {
        "type": "h2",
        "text": "Security and data residency checks by model"
      },
      {
        "type": "p",
        "text": "Nearshore and offshore teams can both meet strong security standards, but the checks differ. For any model, confirm where source code and personal data are stored, which devices developers use, how access is granted and removed, and whether the vendor holds certifications such as Cyber Essentials, ISO 27001 or SOC 2 where your buyers require them. For EU personal data, check the transfer mechanism and processor terms before any access is granted from outside the EEA."
      },
      {
        "type": "p",
        "text": "Ask for the access list every month. Teams that rotate people often forget to remove accounts, and that gap is a common route to incidents."
      },
      {
        "type": "h2",
        "text": "Contract structure that keeps the model honest"
      },
      {
        "type": "p",
        "text": "Whether nearshore or offshore, the contract should match the way the work is delivered. Fixed-price contracts suit a defined scope with acceptance tests. Time-and-materials contracts suit discovery and evolving products, provided there are weekly reports, a shared backlog and a cap on hours for each sprint. Avoid mixing the two in a way that hides who carries the risk of rework. Write down the acceptance process, the payment milestones and the notice period for changes in key staff."
      },
      {
        type: 'cta',
        text: 'Deciding between nearshore and offshore for your next build?',
        href: '/contact',
        label: 'Discuss your team model',
      },
      {
        type: 'sources',
        title: 'Sources',
        items: [
          { label: 'Eurostat: Labour cost statistics', href: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Labour_cost_statistics' },
          { label: 'Time zone reference: GMT and daylight saving (gov.uk)', href: 'https://www.gov.uk/when-do-the-clocks-change' },
        ],
      },
    ],
  },
  {
    slug: 'best-tech-stack-saas-startups-2026',
    title: 'Best Tech Stack for SaaS Startups in 2026: A Practical Guide',
    description:
      'The best tech stack for SaaS startups in 2026: a lean React, Node.js and Postgres baseline with hosting, billing, auth and observability that protects runway.',
    keywords: [
      'best tech stack for SaaS startups',
      'SaaS tech stack 2026',
      'SaaS startup architecture',
      'React Node Postgres SaaS',
    ],
    category: 'SaaS',
    author: 'Shansofts Team',
    publishedAt: '2026-12-22',
    updatedAt: '2026-12-22',
    readTime: '9 min read',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Startup founders planning a SaaS architecture on a whiteboard in a bright office',
    imageCaption: 'Boring, well-supported tools let you spend the runway on product learning.',
    excerpt:
      'The best SaaS stack is the one your team can ship and run with confidence. Here is a proven 2026 baseline for startups in Europe, the UK, the US and Australia.',
    faqs: [
      {
        q: 'What is the best tech stack for a SaaS startup in 2026?',
        a: 'For most teams, a TypeScript stack with React or Next.js on the front end, Node.js APIs, managed Postgres, Stripe for billing, a managed cloud host and basic observability is a proven baseline. Choose the team’s strongest skills over fashionable tools.',
      },
      {
        q: 'Should a SaaS startup use microservices?',
        a: 'Usually not at the start. A modular monolith with clear domain boundaries is easier to ship, test and hire for. Split services only when a specific scaling or team boundary forces it.',
      },
      {
        q: 'Is MongoDB or Postgres better for a SaaS MVP?',
        a: 'Postgres is a strong default for relational SaaS data, billing and reporting. MongoDB suits document-heavy data models. Pick based on the data shape, and avoid designing for scale you do not yet have.',
      },
      {
        q: 'When should a SaaS startup add AI features to the stack?',
        a: 'After the core workflow has users and measurable retention. Add evaluation sets, logging, cost controls and data protection from the first AI release.',
      },
    ],
    content: [
      {
        type: 'p',
        text: 'The best tech stack for a SaaS startup in 2026 is a boring, well-supported baseline: a TypeScript front end in React or Next.js, a Node.js API, managed Postgres, Stripe for payments, a managed cloud host and basic monitoring. It is fast to hire for, easy to deploy and widely documented, which matters more than any single framework.',
      },
      {
        type: 'p',
        text: 'This guide is for founders and CTOs choosing a SaaS stack for a first production release in Europe, the UK, the US or Australia. It explains the core choices and the trade-offs. For SaaS builds, see [custom software development](/services/custom-software) and [web development](/services/web-development).',
      },
      {
        type: 'h2',
        text: 'The baseline stack most startups should start with',
      },
      {
        type: 'table',
        caption: 'A lean SaaS stack and the reason for each layer',
        headers: ['Layer', 'Sensible default', 'Why it fits a startup'],
        rows: [
          ['Front end', 'React with Next.js or Vite, TypeScript', 'Large talent pool, good SEO options for marketing pages'],
          ['API', 'Node.js with a typed framework', 'One language across front and back end'],
          ['Database', 'Managed Postgres', 'Relational data, billing and reporting in one place'],
          ['Auth', 'Managed identity or a well-tested library', 'Avoid writing security-critical auth from scratch'],
          ['Payments', 'Stripe billing', 'Subscriptions, invoices and tax handling built in'],
          ['Hosting', 'AWS, Azure, GCP or a managed platform', 'Scale on demand with managed backups'],
          ['Observability', 'Error tracking, logs and uptime alerts', 'Know when customers are affected before they tell you'],
        ],
      },
      {
        type: 'h2',
        text: 'Why a modular monolith beats microservices at the start',
      },
      {
        type: 'p',
        text: 'Microservices add deployment, networking and debugging overhead before you have the team or traffic to justify them. A single deployable app with clear modules, tests and internal boundaries ships faster and is easier to split later. Keep domain logic in modules that could become services if needed.',
      },
      {
        type: 'h2',
        text: 'Choosing the database and data model',
      },
      {
        type: 'p',
        text: 'Most SaaS products are relational at their core: accounts, subscriptions, permissions and invoices. Managed Postgres handles that well and supports JSON columns for flexible fields. MongoDB remains a fit for document-heavy products. Pick the model from your data, and plan migrations from the first commit.',
      },
      {
        type: 'h2',
        text: 'Security and compliance from the first release',
      },
      {
        type: 'ul',
        items: [
          'Use managed identity or a proven auth library, with MFA for admin users',
          'Store secrets in a secrets manager, never in the repository',
          'Enable tenant isolation and role-based access checks on every API route',
          'Run dependency and secret scanning in CI and keep an audit log for admin actions',
          'Know where personal data is stored, for GDPR, UK GDPR or the Australian Privacy Act as relevant',
        ],
      },
      {
        type: 'h2',
        text: 'Cost controls that protect runway',
      },
      {
        type: 'ol',
        items: [
          'Set cloud budgets and alerts before the first paying customer.',
          'Prefer managed services where ops headcount is limited.',
          'Use staging and preview environments that shut down when idle.',
          'Review database indexes and query plans before adding more instances.',
        ],
      },
      {
        type: 'h2',
        text: 'When to add AI features and new services',
      },
      {
        type: 'p',
        text: 'Add AI features when the core workflow shows retention and you have an evaluation set to measure quality. Add services or queues when a clear bottleneck appears, such as long-running report jobs or heavy file processing. Each addition should come with logs, a rollback plan and an owner.',
      },
      {
        type: 'h2',
        text: 'Where Shansofts fits',
      },
      {
        type: 'p',
        text: 'Shansofts builds SaaS products on React, Node.js, Postgres and managed cloud infrastructure, with CI/CD, staging and monitoring included from the first sprint. We help startups choose the lightest stack that meets their first milestone and hand over repositories and accounts in the client’s name.',
      },
      {
        "type": "h2",
        "text": "Frontend choices: Next.js or a simpler React setup"
      },
      {
        "type": "p",
        "text": "Choose Next.js when server rendering, SEO for marketing pages and a single framework for both matter. Choose a React single-page app built with Vite when the product is an authenticated dashboard and search visibility is not a concern. Either way, keep the component library, design tokens and accessibility checks consistent from the start. Teams that split the marketing site and the app into separate projects often ship faster than teams forcing both into one codebase."
      },
      {
        "type": "h2",
        "text": "Testing, environments and release discipline"
      },
      {
        "type": "ul",
        "items": [
          "Unit and integration tests for billing, permissions and data migrations",
          "End-to-end tests for signup, checkout and the core workflow",
          "Preview environments per pull request, with seeded test data",
          "Staging that mirrors production configuration, and a one-command rollback"
        ]
      },
      {
        "type": "p",
        "text": "These basics matter more for a startup than any framework choice. A broken billing flow on a Friday is an existential risk when every customer depends on it."
      },
      {
        "type": "h2",
        "text": "Data protection and compliance by default"
      },
      {
        "type": "p",
        "text": "A SaaS product that stores personal data needs a clear answer on where it lives, who can access it and how long it is kept. Build tenant isolation, role-based access and audit logs into the first version. If you sell to UK, EU or Australian customers, map processing against UK GDPR, the GDPR or the Privacy Act early. Our guides on [GDPR-compliant app development](/blog/gdpr-compliant-app-development-checklist) and the [Australian Privacy Act](/blog/australian-privacy-act-software-requirements-2026) explain what changes in practice."
      },
      {
        "type": "h2",
        "text": "A cost-control checklist for the first year"
      },
      {
        "type": "ol",
        "items": [
          "Set cloud budgets and anomaly alerts before the first paying customer.",
          "Choose managed services for databases, queues and authentication where your team is small.",
          "Track cost per active account each month so growth does not hide waste.",
          "Review unused environments, snapshots and idle instances at each sprint review."
        ]
      },
      {
        "type": "h2",
        "text": "When to choose a managed platform over custom infrastructure"
      },
      {
        "type": "p",
        "text": "A managed platform, such as a platform-as-a-service or a managed Kubernetes service with sensible defaults, can remove a lot of operational work. It makes sense when your team is small and deployment speed matters more than fine control. Custom infrastructure becomes worth it when you have specific compliance, latency or cost needs that the platform cannot meet. Revisit the choice at each funding milestone rather than deciding once and never again."
      },
      {
        "type": "p",
        "text": "Whichever route you take, keep infrastructure defined as code so that environments can be recreated, reviewed and audited."
      },
      {
        type: 'cta',
        text: 'Planning a SaaS MVP and want a stack review?',
        href: '/contact',
        label: 'Book a stack review',
      },
      {
        type: 'sources',
        title: 'Sources',
        items: [
          { label: 'Stripe Billing documentation', href: 'https://stripe.com/docs/billing' },
          { label: 'PostgreSQL documentation', href: 'https://www.postgresql.org/docs/' },
          { label: 'OWASP Application Security Verification Standard', href: 'https://owasp.org/www-project-application-security-verification-standard/' },
        ],
      },
    ],
  },
]
