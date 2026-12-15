// DRAFT TEMPLATES. [SQUARE BRACKETS] wali cheezein placeholders hain.
// Publish karne se pehle asli details daalo aur kisi legal professional se verify karwao.

export const studioPrivacy = [
  {
    heading: '1. Introduction',
    paragraphs: [
      'This Privacy Policy explains how [LEGAL ENTITY NAME] ("FivePixelStudio", "we", "us") handles information when you visit our website.',
      'It applies to the studio website only. Each game has its own separate Privacy Policy on its game page.',
    ],
  },
  {
    heading: '2. Information we collect',
    paragraphs: ['If you contact us, we receive your email address and the content of your message.'],
    list: [
      '[DECIDE: Does this website use analytics or cookies? If yes, describe them here. If no, state that it does not.]',
    ],
  },
  {
    heading: '3. How we use information',
    paragraphs: ['We use information only to respond to enquiries and to operate and improve this website.'],
  },
  {
    heading: '4. Third-party services',
    paragraphs: ['Our website is hosted by [HOSTING PROVIDER: confirm after deployment]. [LIST ANY OTHER THIRD-PARTY SERVICES]'],
  },
  {
    heading: '5. Data retention and security',
    paragraphs: ['We keep information only as long as needed for the purposes above. [DESCRIBE RETENTION PERIOD]'],
  },
  {
    heading: '6. Your rights',
    paragraphs: ['Depending on where you live, you may have rights to access, correct or delete your information. [DESCRIBE HOW TO REQUEST THIS]'],
  },
  {
    heading: "7. Children's privacy",
    paragraphs: ['[DECIDE AND DESCRIBE YOUR POLICY ON CHILDREN UNDER 13 / 16]'],
  },
  {
    heading: '8. Changes to this policy',
    paragraphs: ['We may update this policy from time to time. The latest version will always be on this page.'],
  },
  {
    heading: '9. Contact',
    paragraphs: ['[LEGAL ENTITY NAME], [STUDIO ADDRESS], [CONTACT EMAIL]'],
  },
]

export const studioTerms = [
  {
    heading: '1. Acceptance of terms',
    paragraphs: [
      'By using this website you agree to these Terms & Conditions. They apply to the studio website only. Each game has its own separate Terms & Conditions.',
    ],
  },
  {
    heading: '2. Use of the website',
    paragraphs: ['You agree to use this website lawfully and not to interfere with its operation or security.'],
  },
  {
    heading: '3. Intellectual property',
    paragraphs: [
      'All content on this website, including the FivePixelStudio name, logo, artwork and text, belongs to [LEGAL ENTITY NAME] unless stated otherwise, and may not be copied without permission.',
    ],
  },
  {
    heading: '4. Third-party links',
    paragraphs: ['This website may link to third-party sites. We are not responsible for their content or practices.'],
  },
  {
    heading: '5. Disclaimer and limitation of liability',
    paragraphs: ['[DESCRIBE DISCLAIMERS AND LIABILITY LIMITS: get legal advice]'],
  },
  {
    heading: '6. Governing law',
    paragraphs: ['These terms are governed by the laws of [COUNTRY / STATE].'],
  },
  {
    heading: '7. Changes',
    paragraphs: ['We may update these terms from time to time. Continued use means you accept the updated terms.'],
  },
  {
    heading: '8. Contact',
    paragraphs: ['[LEGAL ENTITY NAME], [STUDIO ADDRESS], [CONTACT EMAIL]'],
  },
]

export const gamePrivacy = (game) => [
  {
    heading: '1. Introduction',
    paragraphs: [
      `This Privacy Policy applies only to the mobile game ${game.title}, published by [LEGAL ENTITY NAME] ("FivePixelStudio").`,
    ],
  },
  {
    heading: '2. Information the game collects',
    paragraphs: ['[DECIDE AND LIST EXACTLY WHAT DATA THE GAME COLLECTS, e.g. device info, advertising ID, gameplay data, or none]'],
  },
  {
    heading: '3. Third-party services and SDKs',
    paragraphs: ['[LIST EVERY ADS / ANALYTICS / CRASH-REPORTING SERVICE USED. This must match your Google Play "Data safety" form.]'],
  },
  {
    heading: '4. Permissions',
    paragraphs: ['[LIST ANY ANDROID PERMISSIONS THE GAME REQUESTS AND WHY, or state that none are needed]'],
  },
  {
    heading: "5. Children's privacy",
    paragraphs: ['[DECIDE: target age group and how children\'s data is handled]'],
  },
  {
    heading: '6. Data retention and deletion',
    paragraphs: ['[DESCRIBE HOW LONG DATA IS KEPT AND HOW USERS CAN REQUEST DELETION]'],
  },
  {
    heading: '7. Your rights',
    paragraphs: ['[DESCRIBE USER RIGHTS BASED ON YOUR REGIONS]'],
  },
  {
    heading: '8. Changes to this policy',
    paragraphs: ['We may update this policy. The latest version will always be on this page.'],
  },
  {
    heading: '9. Contact',
    paragraphs: ['[LEGAL ENTITY NAME], [CONTACT EMAIL]'],
  },
]

export const gameTerms = (game) => [
  {
    heading: '1. Acceptance of terms',
    paragraphs: [`By downloading or playing ${game.title} you agree to these Terms & Conditions.`],
  },
  {
    heading: '2. Licence to play',
    paragraphs: [`We grant you a personal, non-exclusive, non-transferable licence to play ${game.title} on your own device.`],
  },
  {
    heading: '3. Rules of conduct',
    paragraphs: ['You agree not to cheat, hack, reverse-engineer or misuse the game. [ADD ANY OTHER RULES]'],
  },
  {
    heading: '4. Ads and in-app purchases',
    paragraphs: ['[DECIDE: Does the game show ads or sell in-app purchases? Describe terms, refunds and virtual items here, or state that it does not.]'],
  },
  {
    heading: '5. Intellectual property',
    paragraphs: [`${game.title}, including its artwork, characters, music and code, belongs to [LEGAL ENTITY NAME].`],
  },
  {
    heading: '6. Updates and availability',
    paragraphs: ['We may update, change or discontinue the game at any time.'],
  },
  {
    heading: '7. Disclaimer and limitation of liability',
    paragraphs: ['[DESCRIBE DISCLAIMERS AND LIABILITY LIMITS: get legal advice]'],
  },
  {
    heading: '8. Termination',
    paragraphs: ['We may suspend or end your access if you break these terms.'],
  },
  {
    heading: '9. Governing law',
    paragraphs: ['These terms are governed by the laws of [COUNTRY / STATE].'],
  },
  {
    heading: '10. Contact',
    paragraphs: ['[LEGAL ENTITY NAME], [CONTACT EMAIL]'],
  },
]