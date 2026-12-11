export type Lang = 'en' | 'ar';

export interface Presenter {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  editorialPhoto: string;
  focal: string;
}

export interface ContentPillar {
  num: string;
  title: string;
  tagline: string;
  description: string;
  examplesLabel: string;
  examples: string[];
  closingLabel: string;
  closing: string;
  image: string;
}

export interface EpisodeSegment {
  step: string;
  title: string;
  duration: string;
  seconds: number;
  description: string;
}

export interface EventCategory {
  id: string;
  tag: string;
  title: string;
  image: string;
  accent: string;
  points: string[];
}

export interface ProductionPhase {
  phase: string;
  title: string;
  items: string[];
}

export interface EditionContent {
  meta: {
    dir: 'ltr' | 'rtl';
    langName: string;
    switchLabel: string;
    title: string;
  };
  nav: {
    sections: { id: string; label: string }[];
    watchFilm: string;
  };
  hero: {
    kicker: string;
    subtitle: string;
    tagline: string;
    presentedByLabel: string;
    presentersLine: string;
    productionLabel: string;
    ctaExplore: string;
    ctaVideo: string;
    scrollHint: string;
  };
  videos: {
    v1: { title: string; subtitle: string; badge: string; duration: string };
    v2: { title: string; subtitle: string; badge: string; duration: string };
    v3: { title: string; subtitle: string; badge: string; duration: string };
    v4: { title: string; subtitle: string; badge: string; duration: string };
    playLabel: string;
    conceptualNote: string;
  };
  bigIdea: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    visionLabel: string;
    visionText: string;
  };
  showIdentity: {
    eyebrow: string;
    headline: string;
    lead: string;
    specs: { label: string; value: string }[];
  };
  presenters: {
    eyebrow: string;
    headline: string;
    items: Presenter[];
    chemistryTitle: string;
    chemistryText: string;
    groupCaption: string;
  };
  pillars: {
    eyebrow: string;
    headline: string;
    lead: string;
    items: ContentPillar[];
  };
  episodeStructure: {
    eyebrow: string;
    headline: string;
    lead: string;
    totalLabel: string;
    totalValue: string;
    segments: EpisodeSegment[];
    flexibilityNote: string;
  };
  eventCoverage: {
    eyebrow: string;
    headline: string;
    lead: string;
    categories: EventCategory[];
  };
  digitalStrategy: {
    eyebrow: string;
    headline: string;
    lead: string;
    streams: {
      badge: string;
      title: string;
      items: string[];
    }[];
    deliverablesTitle: string;
    deliverables: { value: string; label: string }[];
    deliverablesNote: string;
  };
  visualIdentity: {
    eyebrow: string;
    headline: string;
    overallFeelLabel: string;
    overallFeel: string;
    colorsTitle: string;
    colors: { name: string; hex: string; role: string }[];
    directionTitle: string;
    directions: string[];
    applicationsTitle: string;
    applications: string[];
    brandCredit: string;
  };
  whyGameOn: {
    eyebrow: string;
    headline: string;
    values: { num: string; title: string; description: string }[];
  };
  partnership: {
    eyebrow: string;
    headline: string;
    intro: string;
    frameworkBadge: string;
    items: string[];
    disclaimer: string;
  };
  production: {
    eyebrow: string;
    headline: string;
    lead: string;
    phases: ProductionPhase[];
  };
  measurement: {
    eyebrow: string;
    headline: string;
    lead: string;
    kpis: { code: string; label: string }[];
    reportingNote: string;
  };
  future: {
    eyebrow: string;
    headline: string;
    body: string;
    coreLabel: string;
    extensions: { name: string; subtitle: string; description: string }[];
  };
  finalMessage: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    paragraphs: string[];
    closingCta: string;
    tagline: string;
    presentedBy: string;
    producedBy: string;
  };
}

export const CONTENT: Record<Lang, EditionContent> = {
  en: {
    meta: {
      dir: 'ltr',
      langName: 'English',
      switchLabel: 'العربية',
      title: 'GAME ON QATAR — Official Sports Entertainment Proposal | ProMedia',
    },
    nav: {
      sections: [
        { id: 'hero', label: 'Overview' },
        { id: 'big-idea', label: 'The Big Idea' },
        { id: 'show-identity', label: 'Show Identity' },
        { id: 'presenters', label: 'Presenters' },
        { id: 'pillars', label: 'Content Pillars' },
        { id: 'episode', label: 'Episode Flow' },
        { id: 'events', label: 'Event Coverage' },
        { id: 'digital', label: 'Digital Strategy' },
        { id: 'visual-identity', label: 'Visual Identity' },
        { id: 'why', label: 'Why Game On' },
        { id: 'partnership', label: 'Partnership' },
        { id: 'production', label: 'Production' },
        { id: 'measurement', label: 'Measurement' },
        { id: 'future', label: 'The Future' },
        { id: 'final', label: 'Closing' },
      ],
      watchFilm: 'Opening Film',
    },
    hero: {
      kicker: 'Official Sports Entertainment Proposal',
      subtitle: 'A Special Proposal for Qatar’s Sporting Events',
      tagline: 'SPORTS. PEOPLE. EXPERIENCES.',
      presentedByLabel: 'Presented by',
      presentersLine: 'Mazen, Moaz & Mohamed Elhagan',
      productionLabel: 'Concept & Production',
      ctaExplore: 'Explore the Proposal',
      ctaVideo: 'Watch Cinematic Opening',
      scrollHint: 'Scroll to explore',
    },
    videos: {
      v1: {
        badge: 'Film 01 — Cinematic Opening',
        title: 'GAME ON QATAR — The Experience Begins',
        subtitle: 'Energy of Qatar, stadium atmosphere, global fans, and human connection through sports.',
        duration: '00:48',
      },
      v2: {
        badge: 'Film 02 — Show Concept Trailer',
        title: 'Discover the GAME ON QATAR Experience',
        subtitle: 'A dynamic preview of the show format across all six entertainment pillars.',
        duration: '01:02',
      },
      v3: {
        badge: 'Film 03 — The Presenters',
        title: 'Three Personalities. One Experience.',
        subtitle: 'Introducing Mazen, Moaz, and Mohamed Elhagan as one unified on-screen team.',
        duration: '00:38',
      },
      v4: {
        badge: 'Film 04 — Digital Sports Experience',
        title: 'One Event. Endless Stories.',
        subtitle: 'How a single sporting event powers a complete multi-platform digital content ecosystem.',
        duration: '00:38',
      },
      playLabel: 'Play Film',
      conceptualNote: 'Conceptual motion presentation visual prepared by ProMedia.',
    },
    bigIdea: {
      eyebrow: '01 — The Big Idea',
      headline: 'More Than Just Sports… It’s an Experience!',
      paragraphs: [
        'GAME ON QATAR is a sports entertainment show designed to transform sporting events in Qatar into engaging media experiences filled with challenges, human moments, and genuine audience interaction.',
        'We do not deliver conventional sports coverage. Instead, we create content that makes the audience part of the event and gives viewers the opportunity to discover sports from a fresh, entertaining perspective.',
        'From stadiums to fan zones, and from athletic challenges to spontaneous encounters with spectators, we take viewers on a journey that unites entertainment, sports, culture, and human stories.',
      ],
      visionLabel: 'Our Vision',
      visionText:
        'To turn every sporting event into an unforgettable entertainment experience that connects people, celebrates sports, and showcases Qatar to the world.',
    },
    showIdentity: {
      eyebrow: '02 — Show Identity',
      headline: 'A Scalable Digital Entertainment Platform',
      lead: 'Built for modern digital audiences with the polish of international sports broadcasting.',
      specs: [
        { label: 'Program Name', value: 'GAME ON QATAR' },
        { label: 'Tagline', value: 'SPORTS. PEOPLE. EXPERIENCES.' },
        { label: 'Genre', value: 'Sports Entertainment / Reality / Challenges / Lifestyle' },
        { label: 'Format', value: 'Digital Entertainment Show' },
        { label: 'Language', value: 'Arabic, with opportunities for English and multilingual audience interactions' },
        { label: 'Episode Duration', value: '10–15 Minutes' },
        { label: 'Distribution', value: 'YouTube, Instagram, TikTok, Facebook and other digital platforms' },
        { label: 'Presenters', value: 'Mazen, Moaz & Mohamed Elhagan' },
      ],
    },
    presenters: {
      eyebrow: '03 — The Presenters',
      headline: 'Three Personalities. One Experience.',
      items: [
        {
          id: 'mazen',
          name: 'Mazen',
          role: 'The Entertainer',
          bio: 'Mazen is the source of energy and comedy on the show—interacting naturally with crowds, diving into challenges, and creating spontaneous, entertaining moments.',
          photo: './assets/presenters/mazen-portrait.jpeg',
          editorialPhoto: './assets/presenters/mazen-editorial.jpeg',
          focal: 'center 15%',
        },
        {
          id: 'moaz',
          name: 'Moaz',
          role: 'The Competitor',
          bio: 'Moaz brings the spirit of competition and challenge—leading athletic contests and testing the skills of both the audience and the presenters.',
          photo: './assets/presenters/moaz-portrait.jpeg',
          editorialPhoto: './assets/presenters/moaz-editorial.jpeg',
          focal: 'center 18%',
        },
        {
          id: 'elhagan',
          name: 'Mohamed Elhagan',
          role: 'The Connector',
          bio: 'Mohamed Elhagan is the bridge between the show and the event—leading conversations, uncovering compelling stories, and presenting experiences that connect entertainment with the core message of the event.',
          photo: './assets/presenters/mohamed-elhagan-portrait.jpg',
          editorialPhoto: './assets/presenters/mohamed-elhagan-editorial.jpg',
          focal: 'center 20%',
        },
      ],
      chemistryTitle: 'The Chemistry',
      chemistryText:
        'What truly distinguishes GAME ON QATAR is not only its segments, but the authentic chemistry among the three presenters and the unexpected, real moments that unfold between them and the audience.',
      groupCaption: 'Moaz, Mazen & Mohamed Elhagan — Authentic on-screen chemistry.',
    },
    pillars: {
      eyebrow: '04 — Content Pillars',
      headline: 'Six Distinct Entertainment Segments',
      lead: 'Every episode blends competitive action, global fan culture, venue discovery, and human storytelling.',
      items: [
        {
          num: '01',
          title: 'Fan Challenge',
          tagline: 'The Audience Is the Star of the Game.',
          description: 'Direct, high-energy challenges with spectators right inside the sporting events.',
          examplesLabel: 'Challenge Formats',
          examples: [
            'Goal-shooting challenge',
            'Precision target challenge',
            'Reaction speed challenge',
            'Athletic skills challenge',
            'Head-to-head challenges between fans and presenters',
          ],
          closingLabel: 'Goal',
          closing: 'Create entertaining moments and genuine live engagement with event attendees.',
          image: './assets/visuals/fan_challenge_zone.jpg',
        },
        {
          num: '02',
          title: 'Who Knows More?',
          tagline: 'Who Really Knows Sports Best?',
          description: 'Fast-paced sports trivia competitions between the presenters and the audience.',
          examplesLabel: 'Trivia Topics',
          examples: [
            'Questions about the history of sports',
            'International tournaments and milestones',
            'Questions about Qatar and its sports venues',
            'General sports knowledge challenges',
          ],
          closingLabel: 'Format',
          closing: 'Every correct answer brings the contestant one step closer to victory.',
          image: './assets/visuals/event_family_community.jpg',
        },
        {
          num: '03',
          title: 'Fans of the World',
          tagline: 'The Whole World in One Place.',
          description: 'An interactive segment connecting with fans across diverse nationalities and cultures.',
          examplesLabel: 'What We Discover',
          examples: [
            'Where did the fan travel from?',
            'Which team do they support?',
            'What is their most unforgettable sporting moment?',
            'How do they experience sports in Qatar?',
            'What unites people despite different languages and cultures?',
          ],
          closingLabel: 'Message',
          closing: 'Sports is a universal language that brings everyone together.',
          image: './assets/visuals/fans_of_the_world.jpg',
        },
        {
          num: '04',
          title: 'Beyond the Game',
          tagline: 'Discover What Lies Behind the Event.',
          description: 'A curated tour taking viewers behind the scenes to discover what is rarely seen during matches and broadcasts.',
          examplesLabel: 'Exploration Areas',
          examples: [
            'Exploring world-class sports venues',
            'Discovering facilities and operational setups',
            'Experiencing fan zones and visitor attractions',
            'Highlighting venue technologies and innovation',
            'Interviews with organizers, staff, and experts',
          ],
          closingLabel: 'Strategic Value',
          closing: 'Gives the Committee a compelling showcase for sports infrastructure and the lasting legacy of each event.',
          image: './assets/visuals/beyond_the_game_venue.jpg',
        },
        {
          num: '05',
          title: 'The Ultimate Challenge',
          tagline: 'The Biggest Showdown Between the Three.',
          description: 'In every episode, Mazen, Moaz, and Mohamed Elhagan face off in a fresh competitive showdown.',
          examplesLabel: 'Showdown Examples',
          examples: [
            'Who can score the highest number of goals?',
            'Who succeeds in the precision skills challenge?',
            'Who can identify the most sports?',
            'Who achieves the top overall score?',
          ],
          closingLabel: 'The Stakes',
          closing: 'In the end, there is one winner—and a lighthearted entertaining forfeit for the loser.',
          image: './assets/presenters/presenters-group-trio.jpeg',
        },
        {
          num: '06',
          title: 'One Story, One Passion',
          tagline: 'Behind Every Fan Is a Story.',
          description: 'A human-interest segment highlighting inspiring personal stories connected to sports.',
          examplesLabel: 'Who We Meet',
          examples: [
            'An aspiring young athlete',
            'A devoted fan who traveled thousands of kilometers',
            'A dedicated event volunteer',
            'An individual whose life was positively transformed by sports',
          ],
          closingLabel: 'Objective',
          closing: 'Celebrate the human spirit of sports—going far beyond scores and competition.',
          image: './assets/visuals/event_marathon_running.jpg',
        },
      ],
    },
    episodeStructure: {
      eyebrow: '05 — Episode Structure',
      headline: 'A Dynamic 10–15 Minute Journey',
      lead: 'Designed for high viewer retention with fast pacing, rhythmic variety, and a rewarding finale.',
      totalLabel: 'Target Episode Length',
      totalValue: '10–15 Minutes',
      segments: [
        {
          step: '01',
          title: 'Opening',
          duration: '30 Seconds',
          seconds: 30,
          description: 'A fast, high-energy opening from the heart of the event, introducing the venue and the episode’s main challenge.',
        },
        {
          step: '02',
          title: 'The Experience',
          duration: '2 Minutes',
          seconds: 120,
          description: 'Exploring the event grounds, immersing viewers in the live atmosphere, and meeting the crowd.',
        },
        {
          step: '03',
          title: 'Fan Challenge',
          duration: '3 Minutes',
          seconds: 180,
          description: 'Jumping directly into live athletic challenges with event spectators.',
        },
        {
          step: '04',
          title: 'Fans of the World',
          duration: '2 Minutes',
          seconds: 120,
          description: 'Rapid, joyful encounters with international fans and their personal sporting experiences.',
        },
        {
          step: '05',
          title: 'Beyond the Game',
          duration: '3 Minutes',
          seconds: 180,
          description: 'Uncovering the facilities, technologies, and curated experiences surrounding the event.',
        },
        {
          step: '06',
          title: 'The Ultimate Challenge',
          duration: '3 Minutes',
          seconds: 180,
          description: 'The signature head-to-head final challenge between Mazen, Moaz, and Mohamed Elhagan.',
        },
        {
          step: '07',
          title: 'The Final Moment',
          duration: '1 Minute',
          seconds: 60,
          description: 'Crowning the episode winner, closing thoughts, and inviting viewers to tune in for the next episode.',
        },
      ],
      flexibilityNote: 'Segment order and durations can be tailored flexibly according to the nature of each sporting event.',
    },
    eventCoverage: {
      eyebrow: '06 — Special Event Coverage',
      headline: 'Adaptable Across Every Sporting Event',
      lead: 'One cohesive entertainment identity tailored dynamically to Qatar’s diverse sporting calendar.',
      categories: [
        {
          id: 'football',
          tag: 'Stadium & Pitch',
          title: 'Football Events',
          image: './assets/visuals/fan_challenge_zone.jpg',
          accent: '#8A1538',
          points: [
            'Skills and precision shooting challenges',
            'Live fan interviews and matchday energy',
            'Audience match predictions',
            'Fast-paced football trivia competitions',
          ],
        },
        {
          id: 'running',
          tag: 'Endurance & City',
          title: 'Running & Marathon Events',
          image: './assets/visuals/event_marathon_running.jpg',
          accent: '#A81D47',
          points: [
            'Speed and endurance challenges',
            'Encounters with runners and participants',
            'Inspiring personal stories from athletes',
            'Spectator and family experiences along the route',
          ],
        },
        {
          id: 'international',
          tag: 'Global Tournaments',
          title: 'International Sporting Events',
          image: './assets/visuals/fans_of_the_world.jpg',
          accent: '#73112E',
          points: [
            'Multinational fan interviews',
            'Cultural and sporting crossover challenges',
            'Introducing viewers to diverse sports disciplines',
            'Celebrating global cultural diversity in Qatar',
          ],
        },
        {
          id: 'family',
          tag: 'Community & Youth',
          title: 'Family & Community Sports Events',
          image: './assets/visuals/event_family_community.jpg',
          accent: '#9A1B40',
          points: [
            'Fun family-oriented challenges',
            'Interactive group games',
            'Active participation of children and youth',
            'Entertaining content reflecting community spirit',
          ],
        },
      ],
    },
    digitalStrategy: {
      eyebrow: '07 — Digital Content Strategy',
      headline: 'The Show Doesn’t End When the Event Ends.',
      lead: 'Every event powers a multi-format content engine engineered for sustained reach and engagement across platforms.',
      streams: [
        {
          badge: 'Flagship Long-Form',
          title: 'Main Episode',
          items: ['One flagship digital episode of 10 to 15 minutes crafted for YouTube and primary digital channels.'],
        },
        {
          badge: 'Vertical Multiplication',
          title: 'Short-Form Content',
          items: [
            'Reels, TikTok, and YouTube Shorts clips',
            'Standalone sports challenges',
            'Spontaneous comedy moments',
            'Standout audience answers and reactions',
            'Behind-the-scenes production highlights',
          ],
        },
        {
          badge: 'Two-Way Community',
          title: 'Interactive Content',
          items: [
            'Audience polls and predictions',
            'Direct questions for online viewers',
            'Fan voting on challenge winners',
            'Online challenges inviting digital followers to participate',
          ],
        },
      ],
      deliverablesTitle: 'Suggested Deliverables Per Event',
      deliverables: [
        { value: '1', label: 'Main Episode (10–15 Min)' },
        { value: '8–12', label: 'Short Videos' },
        { value: '3–5', label: 'Interactive Clips' },
        { value: 'BTS', label: 'Behind-the-Scenes Content' },
        { value: 'HD', label: 'Photography & Event Highlights' },
      ],
      deliverablesNote:
        'Final deliverables are determined according to event scale, filming days, and the agreed production scope.',
    },
    visualIdentity: {
      eyebrow: '08 — Visual Identity',
      headline: 'A Global Sports Brand with a Strong Qatari Identity',
      overallFeelLabel: 'Brand Essence',
      overallFeel: 'A global sports entertainment brand anchored in a proud, contemporary Qatari visual identity.',
      colorsTitle: 'Core Brand Palette',
      colors: [
        { name: 'Qatar Maroon', hex: '#8A1538', role: 'Primary Signature Accent' },
        { name: 'Pure White', hex: '#FFFFFF', role: 'Clarity & High Contrast' },
        { name: 'Deep Black', hex: '#09090C', role: 'Cinematic Broadcast Canvas' },
        { name: 'Dark Charcoal', hex: '#141419', role: 'Editorial Surface Depth' },
      ],
      directionTitle: 'Visual Direction',
      directions: [
        'Dynamic Sports Graphics',
        'Bold Contemporary Typography',
        'Fast-Paced Editorial Editing',
        'Energetic Broadcast Transitions',
        'Modern Motion Graphics System',
      ],
      applicationsTitle: 'System Applications',
      applications: [
        'Official Website',
        'Video Openings',
        'Social Media',
        'Episode Graphics',
        'Presenter Titles',
        'Segment Introductions',
        'Episode Thumbnails',
      ],
      brandCredit: 'Concept & Visual Production System by ProMedia',
    },
    whyGameOn: {
      eyebrow: '09 — Strategic Value',
      headline: 'Why GAME ON QATAR?',
      values: [
        {
          num: '01',
          title: 'Audience Engagement',
          description: 'Transforming spectators from passive viewers into active co-creators of the content experience.',
        },
        {
          num: '02',
          title: 'Qatar’s Global Image',
          description: 'Showcasing Qatar as a premier destination hosting world-class sporting experiences that unite diverse cultures.',
        },
        {
          num: '03',
          title: 'Sports Legacy',
          description: 'Highlighting the value of world-class sports venues, infrastructure, and the sustainable legacy of each event.',
        },
        {
          num: '04',
          title: 'Youth Engagement',
          description: 'Presenting sports to youth and new generations in an entertaining, relatable, contemporary voice.',
        },
        {
          num: '05',
          title: 'International Reach',
          description: 'Connecting with multinational audiences through universally engaging visual and interactive storytelling.',
        },
        {
          num: '06',
          title: 'Long-Term Content Value',
          description: 'Building a lasting content library reusable and distributable well beyond the event, subject to agreed usage rights.',
        },
      ],
    },
    partnership: {
      eyebrow: '10 — Proposed Partnership',
      headline: 'Proposed Collaboration Framework',
      intro:
        'We propose collaborating with the Supreme Committee for Delivery & Legacy to develop and produce GAME ON QATAR as a dedicated sports entertainment content platform accompanying major sporting events.',
      frameworkBadge: 'Proposed Framework — Subject to Mutual Agreement',
      items: [
        'Adopting the show as an entertainment platform associated with designated sporting events',
        'Granting filming access within approved event locations',
        'Coordinating production logistics with event organizing entities',
        'Facilitating access to approved fan zones and audience experiences',
        'Enabling interview opportunities with participants and guests following official approvals',
        'Developing a customized content plan tailored to each event',
        'Approving visual identity guidelines and brand/logo usage rights',
        'Publishing and distributing content across mutually agreed channels and platforms',
      ],
      disclaimer:
        'Note: All items above represent a proposed collaboration framework submitted for review and discussion, and do not constitute an existing agreement or approved arrangement.',
    },
    production: {
      eyebrow: '11 — Production Approach',
      headline: 'Four-Stage Production Pipeline',
      lead: 'A disciplined, end-to-end broadcast workflow managed by ProMedia from initial concept to multi-platform delivery.',
      phases: [
        {
          phase: 'Phase 01',
          title: 'Planning',
          items: [
            'Studying the nature and audience of the event',
            'Developing the episode creative concept',
            'Designing challenges and segment lineup',
            'Preparing the detailed filming plan',
            'Content approval and coordination with organizers',
          ],
        },
        {
          phase: 'Phase 02',
          title: 'Production',
          items: [
            'On-ground filming inside the sporting event',
            'Capturing live challenges and interviews',
            'Documenting authentic fan experiences',
            'Producing supplementary short-form and photo assets',
          ],
        },
        {
          phase: 'Phase 03',
          title: 'Post Production',
          items: [
            'Editing the flagship main episode',
            'Designing and integrating broadcast motion graphics',
            'Preparing vertical short-form edits',
            'Adding subtitles and localization as needed',
            'Final content review and official sign-off',
          ],
        },
        {
          phase: 'Phase 04',
          title: 'Distribution',
          items: [
            'Publishing the flagship episode',
            'Rolling out short-form clips across platforms',
            'Repurposing content for sustained visibility',
            'Monitoring performance and audience interaction',
          ],
        },
      ],
    },
    measurement: {
      eyebrow: '12 — Success Measurement',
      headline: 'Transparent Performance Indicators',
      lead: 'Program impact will be evaluated through clear, structured metrics aligned with the agreed scope of collaboration.',
      kpis: [
        { code: 'KPI 01', label: 'Total Views' },
        { code: 'KPI 02', label: 'Audience Reach' },
        { code: 'KPI 03', label: 'Average Watch Time' },
        { code: 'KPI 04', label: 'Engagement & Participation Rate' },
        { code: 'KPI 05', label: 'Shares & Reposts' },
        { code: 'KPI 06', label: 'Volume of Content Produced' },
        { code: 'KPI 07', label: 'Diversity of Participating Nationalities & Groups' },
        { code: 'KPI 08', label: 'On-Ground Audience Engagement at Events' },
      ],
      reportingNote:
        'A structured performance report will be delivered after each phase or event in accordance with the agreed scope of collaboration.',
    },
    future: {
      eyebrow: '13 — The Future',
      headline: 'From a Show to a Continuous Sports Platform',
      body: 'The ambition of GAME ON QATAR does not stop at a single event. We aspire to evolve it into a continuous sports entertainment platform accompanying Qatar’s major sporting milestones—delivering fresh content that unites fans, sports, culture, and human stories.',
      coreLabel: 'GAME ON QATAR ECOSYSTEM',
      extensions: [
        {
          name: 'GAME ON QATAR',
          subtitle: 'Main Show',
          description: 'The flagship 10–15 minute digital entertainment episodes anchored in Qatar’s premier sporting events.',
        },
        {
          name: 'GAME ON CHALLENGES',
          subtitle: 'Standalone Challenge Series',
          description: 'High-energy competitive episodes and viral short challenges built around athletic skills and fan duels.',
        },
        {
          name: 'GAME ON FANS',
          subtitle: 'Fan Stories & Encounters',
          description: 'Dedicated human stories and spontaneous interviews celebrating supporters from around the globe.',
        },
        {
          name: 'GAME ON BEHIND THE SCENES',
          subtitle: 'Inside the Events',
          description: 'Exclusive access to venues, production teams, technologies, and the people powering Qatar’s sporting legacy.',
        },
      ],
    },
    finalMessage: {
      eyebrow: '14 — Final Message',
      headline: 'GAME ON QATAR Is More Than a Show.',
      subheadline: 'It’s a celebration of sports, people, culture, and unforgettable experiences.',
      paragraphs: [
        'We believe every sporting event has a story worth telling, every fan has a voice worth hearing, and every experience has the potential to inspire millions.',
        'Our mission is to bring these stories to life and showcase the human spirit behind every sporting event in Qatar.',
      ],
      closingCta: 'LET’S MAKE EVERY EVENT A STORY WORTH SHARING.',
      tagline: 'SPORTS. PEOPLE. EXPERIENCES.',
      presentedBy: 'Presented by Mazen, Moaz & Mohamed Elhagan',
      producedBy: 'Concept & Production: ProMedia',
    },
  },

  ar: {
    meta: {
      dir: 'rtl',
      langName: 'العربية',
      switchLabel: 'English',
      title: 'GAME ON QATAR — مقترح ترفيهي رياضي رسمي | ProMedia',
    },
    nav: {
      sections: [
        { id: 'hero', label: 'البداية' },
        { id: 'big-idea', label: 'الفكرة الكبرى' },
        { id: 'show-identity', label: 'هوية البرنامج' },
        { id: 'presenters', label: 'المقدمون' },
        { id: 'pillars', label: 'محاور المحتوى' },
        { id: 'episode', label: 'بناء الحلقة' },
        { id: 'events', label: 'تغطية الفعاليات' },
        { id: 'digital', label: 'الاستراتيجية الرقمية' },
        { id: 'visual-identity', label: 'الهوية البصرية' },
        { id: 'why', label: 'لماذا البرنامج؟' },
        { id: 'partnership', label: 'الشراكة المقترحة' },
        { id: 'production', label: 'منهجية الإنتاج' },
        { id: 'measurement', label: 'قياس النجاح' },
        { id: 'future', label: 'المستقبل' },
        { id: 'final', label: 'الختام' },
      ],
      watchFilm: 'الفيلم الافتتاحي',
    },
    hero: {
      kicker: 'مقترح رسمي لمنصة محتوى ترفيهي رياضي',
      subtitle: 'مقترح خاص للفعاليات الرياضية في قطر',
      tagline: 'رياضة. جمهور. تجارب لا تُنسى.',
      presentedByLabel: 'تقديم',
      presentersLine: 'مازن، معاذ ومحمد الهجان',
      productionLabel: 'الفكرة والإنتاج',
      ctaExplore: 'استكشف المقترح',
      ctaVideo: 'شاهد الفيلم الافتتاحي',
      scrollHint: 'مرر للاستكشاف',
    },
    videos: {
      v1: {
        badge: 'الفيلم 01 — الافتتاحية السينمائية',
        title: 'GAME ON QATAR — بداية التجربة',
        subtitle: 'طاقة قطر، أجواء الملاعب، تفاعل الجماهير العالمية، والتواصل الإنساني عبر الرياضة.',
        duration: '00:48',
      },
      v2: {
        badge: 'الفيلم 02 — العرض التشويقي للبرنامج',
        title: 'اكتشف تجربة GAME ON QATAR',
        subtitle: 'لمحة حيوية عن فورمات البرنامج عبر محاور المحتوى الترفيهية الستة.',
        duration: '01:02',
      },
      v3: {
        badge: 'الفيلم 03 — المقدمون',
        title: 'ثلاث شخصيات. تجربة واحدة.',
        subtitle: 'تعرّف على مازن ومعاذ ومحمد الهجان كفريق واحد متكامل أمام الكاميرا.',
        duration: '00:38',
      },
      v4: {
        badge: 'الفيلم 04 — التجربة الرياضية الرقمية',
        title: 'فعالية واحدة. قصص لا تنتهي.',
        subtitle: 'كيف تتحول فعالية رياضية واحدة إلى منظومة محتوى رقمي متكاملة عبر المنصات.',
        duration: '00:38',
      },
      playLabel: 'تشغيل الفيلم',
      conceptualNote: 'عرض مرئي تصوري من إعداد وإنتاج ProMedia.',
    },
    bigIdea: {
      eyebrow: '01 — الفكرة الكبرى',
      headline: 'أكثر من مجرد رياضة.. دي تجربة!',
      paragraphs: [
        'GAME ON QATAR هو برنامج ترفيهي رياضي يهدف إلى تحويل الفعاليات الرياضية في قطر إلى تجارب إعلامية ممتعة، مليئة بالتحديات والمواقف الإنسانية والتفاعل الجماهيري.',
        'نحن لا نقدم تغطية تقليدية للأحداث الرياضية، بل نصنع محتوى يجعل الجمهور جزءًا من الحدث، ويمنح المشاهد فرصة لاكتشاف الرياضة من زاوية مختلفة.',
        'من الملاعب إلى مناطق المشجعين، ومن التحديات الرياضية إلى اللقاءات العفوية مع الجمهور، نأخذ المشاهد في رحلة تجمع بين الترفيه والرياضة والثقافة والتجارب الإنسانية.',
      ],
      visionLabel: 'رؤيتنا',
      visionText:
        'تحويل كل فعالية رياضية إلى تجربة ترفيهية لا تُنسى تجمع الناس، وتحتفي بالرياضة، وتُبرز قطر أمام العالم.',
    },
    showIdentity: {
      eyebrow: '02 — هوية البرنامج',
      headline: 'منصة ترفيه رياضية رقمية قابلة للتوسع',
      lead: 'مصممة لجمهور المنصات الرقمية بأسلوب إخراجي وهوية بصرية بمستوى البث الرياضي العالمي.',
      specs: [
        { label: 'اسم البرنامج', value: 'GAME ON QATAR' },
        { label: 'الشعار اللفظي', value: 'رياضة. جمهور. تجارب.' },
        { label: 'التصنيف', value: 'ترفيه رياضي / واقعي / تحديات / أسلوب حياة' },
        { label: 'القالب الإنتاجي', value: 'برنامج ترفيهي رقمي' },
        { label: 'اللغة', value: 'العربية، مع فرص للتفاعل بالإنجليزية ومع الجماهير متعددة اللغات' },
        { label: 'مدة الحلقة', value: 'من 10 إلى 15 دقيقة' },
        { label: 'منصات التوزيع', value: 'YouTube وInstagram وTikTok وFacebook والمنصات الرقمية الأخرى' },
        { label: 'المقدمون', value: 'مازن، معاذ ومحمد الهجان' },
      ],
    },
    presenters: {
      eyebrow: '03 — المقدمون',
      headline: 'ثلاث شخصيات. تجربة واحدة.',
      items: [
        {
          id: 'mazen',
          name: 'مازن',
          role: 'روح الترفيه',
          bio: 'مازن هو مصدر الطاقة والكوميديا في البرنامج، يتفاعل مع الجماهير، يدخل في التحديات، ويخلق المواقف العفوية والممتعة.',
          photo: './assets/presenters/mazen-portrait.jpeg',
          editorialPhoto: './assets/presenters/mazen-editorial.jpeg',
          focal: 'center 15%',
        },
        {
          id: 'moaz',
          name: 'معاذ',
          role: 'روح المنافسة',
          bio: 'معاذ هو روح المنافسة والتحدي، يقود المسابقات الرياضية، ويختبر مهارات الجمهور والمقدمين.',
          photo: './assets/presenters/moaz-portrait.jpeg',
          editorialPhoto: './assets/presenters/moaz-editorial.jpeg',
          focal: 'center 18%',
        },
        {
          id: 'elhagan',
          name: 'محمد الهجان',
          role: 'حلقة الوصل',
          bio: 'الهجان هو حلقة الوصل بين البرنامج والحدث، يقود الحوار، يكتشف القصص، ويقدم التجارب بطريقة تربط الترفيه بالرسالة الأساسية للفعالية.',
          photo: './assets/presenters/mohamed-elhagan-portrait.jpg',
          editorialPhoto: './assets/presenters/mohamed-elhagan-editorial.jpg',
          focal: 'center 20%',
        },
      ],
      chemistryTitle: 'الكيمياء بين المقدمين',
      chemistryText:
        'ما يميز GAME ON QATAR ليس فقط الفقرات، بل العلاقة بين المقدمين الثلاثة، والمواقف غير المتوقعة التي تحدث بينهم وبين الجمهور.',
      groupCaption: 'معاذ ومازن ومحمد الهجان — كيمياء حقيقية وحضور عفوي متكامل.',
    },
    pillars: {
      eyebrow: '04 — محاور المحتوى',
      headline: 'ست فقرات ترفيهية متميزة',
      lead: 'تجمع كل حلقة بين التحدي المباشر، وثقافة الجماهير العالمية، واكتشاف المنشآت، والقصص الإنسانية.',
      items: [
        {
          num: '01',
          title: 'تحدي الجمهور',
          tagline: 'الجمهور هو نجم اللعبة.',
          description: 'تحديات مباشرة مع الجمهور داخل الفعاليات الرياضية.',
          examplesLabel: 'أمثلة التحديات',
          examples: [
            'تحدي التسديد على الهدف',
            'تحدي دقة التصويب',
            'تحدي سرعة رد الفعل',
            'تحدي المهارات الرياضية',
            'تحديات بين الجمهور والمقدمين',
          ],
          closingLabel: 'الهدف',
          closing: 'خلق لحظات ترفيهية وتفاعل حقيقي مع الحضور.',
          image: './assets/visuals/fan_challenge_zone.jpg',
        },
        {
          num: '02',
          title: 'مين فاهم أكتر؟',
          tagline: 'مين فاهم في الرياضة أكتر؟',
          description: 'مسابقات معلومات رياضية سريعة بين المقدمين والجمهور.',
          examplesLabel: 'محاور الأسئلة',
          examples: [
            'أسئلة عن تاريخ الرياضة',
            'معلومات عن البطولات العالمية',
            'أسئلة عن قطر والمنشآت الرياضية',
            'تحديات معلومات عامة رياضية',
          ],
          closingLabel: 'آلية الفقرة',
          closing: 'كل إجابة صحيحة تقرب المتسابق من الفوز.',
          image: './assets/visuals/event_family_community.jpg',
        },
        {
          num: '03',
          title: 'جماهير العالم',
          tagline: 'العالم كله في مكان واحد.',
          description: 'فقرة تفاعلية مع الجماهير من مختلف الجنسيات والثقافات.',
          examplesLabel: 'نتعرف على',
          examples: [
            'من أين أتى المشجع؟',
            'ما فريقه المفضل؟',
            'ما أكثر لحظة رياضية لا ينساها؟',
            'كيف يرى التجربة الرياضية في قطر؟',
            'ما الذي يجمع الشعوب رغم اختلاف لغاتها وثقافاتها؟',
          ],
          closingLabel: 'الرسالة',
          closing: 'الرياضة لغة عالمية تجمع الجميع.',
          image: './assets/visuals/fans_of_the_world.jpg',
        },
        {
          num: '04',
          title: 'ما وراء اللعبة',
          tagline: 'اكتشف ما وراء الحدث.',
          description: 'نأخذ المشاهد في جولة مختلفة لاكتشاف ما لا يراه عادةً أثناء مشاهدة المباريات والفعاليات.',
          examplesLabel: 'محطات الجولة',
          examples: [
            'استكشاف المنشآت الرياضية',
            'التعرف على المرافق والتجهيزات',
            'اكتشاف التجارب المتاحة للجمهور',
            'التعرف على التقنيات المستخدمة في المنشآت',
            'مقابلات مع العاملين والمنظمين والخبراء',
          ],
          closingLabel: 'القيمة المضافة',
          closing: 'هذه الفقرة تمنح اللجنة فرصة لإبراز البنية التحتية الرياضية والإرث الذي تتركه الفعاليات.',
          image: './assets/visuals/beyond_the_game_venue.jpg',
        },
        {
          num: '05',
          title: 'التحدي الأكبر',
          tagline: 'التحدي الأكبر بين الثلاثة.',
          description: 'في كل حلقة يخوض مازن ومعاذ والهجان تحديًا مختلفًا.',
          examplesLabel: 'أمثلة المواجهة',
          examples: [
            'من يستطيع تسجيل أكبر عدد من الأهداف؟',
            'من ينجح في تحدي المهارات؟',
            'من يستطيع التعرف على الرياضات المختلفة؟',
            'من يحقق أفضل نتيجة في التحدي؟',
          ],
          closingLabel: 'النهاية',
          closing: 'وفي النهاية هناك فائز واحد وعقاب ترفيهي للخاسر.',
          image: './assets/presenters/presenters-group-trio.jpeg',
        },
        {
          num: '06',
          title: 'قصة واحدة، شغف واحد',
          tagline: 'وراء كل مشجع حكاية.',
          description: 'فقرة إنسانية تستعرض قصصًا ملهمة مرتبطة بالرياضة.',
          examplesLabel: 'شخصيات نلتقي بها',
          examples: [
            'لاعب شاب في بداية حلمه',
            'مشجع سافر آلاف الكيلومترات',
            'متطوع يسهم في نجاح الفعالية',
            'شخص كانت الرياضة سببًا في تغيير حياته',
          ],
          closingLabel: 'الهدف',
          closing: 'تقديم الجانب الإنساني للرياضة، وليس فقط المنافسة والنتائج.',
          image: './assets/visuals/event_marathon_running.jpg',
        },
      ],
    },
    episodeStructure: {
      eyebrow: '05 — بناء الحلقة',
      headline: 'رحلة ترفيهية متصاعدة الإيقاع',
      lead: 'تتبع كل حلقة مسارًا ديناميكيًا يحافظ على تفاعل المشاهد من الثانية الأولى حتى اللحظة الختامية.',
      totalLabel: 'المدة المقترحة للحلقة',
      totalValue: '10–15 دقيقة',
      segments: [
        {
          step: '01',
          title: 'الافتتاحية',
          duration: '30 ثانية',
          seconds: 30,
          description: 'افتتاح سريع من قلب الفعالية، مع تقديم المكان والتحدي الرئيسي للحلقة.',
        },
        {
          step: '02',
          title: 'التجربة والأجواء',
          duration: 'دقيقتان',
          seconds: 120,
          description: 'استكشاف الفعالية والتعرف على أجوائها والجمهور.',
        },
        {
          step: '03',
          title: 'تحدي الجمهور',
          duration: '3 دقائق',
          seconds: 180,
          description: 'الدخول في التحديات الرياضية المباشرة مع الجمهور.',
        },
        {
          step: '04',
          title: 'جماهير العالم',
          duration: 'دقيقتان',
          seconds: 120,
          description: 'لقاءات سريعة مع الجماهير من مختلف الثقافات وتجاربهم.',
        },
        {
          step: '05',
          title: 'ما وراء اللعبة',
          duration: '3 دقائق',
          seconds: 180,
          description: 'اكتشاف المنشآت والتجهيزات والتجارب المرتبطة بالحدث.',
        },
        {
          step: '06',
          title: 'التحدي الأكبر',
          duration: '3 دقائق',
          seconds: 180,
          description: 'التحدي النهائي الحاسم بين المقدمين الثلاثة.',
        },
        {
          step: '07',
          title: 'اللحظة الختامية',
          duration: 'دقيقة واحدة',
          seconds: 60,
          description: 'إعلان الفائز، وخاتمة الحلقة، ودعوة الجمهور لمتابعة الحلقة القادمة.',
        },
      ],
      flexibilityNote: 'يمكن تعديل ترتيب الفقرات ومدتها حسب طبيعة كل فعالية.',
    },
    eventCoverage: {
      eyebrow: '06 — تغطية الفعاليات الخاصة',
      headline: 'مرونة كاملة للتكيف مع مختلف الفعاليات الرياضية',
      lead: 'هوية واحدة متماسكة تتلون بروح كل بطولة وفعالية رياضية تستضيفها قطر.',
      categories: [
        {
          id: 'football',
          tag: 'الملاعب والمباريات',
          title: 'فعاليات كرة القدم',
          image: './assets/visuals/fan_challenge_zone.jpg',
          accent: '#8A1538',
          points: [
            'تحديات المهارات والتسديد',
            'مقابلات المشجعين',
            'توقعات الجماهير',
            'مسابقات معلومات كرة القدم',
          ],
        },
        {
          id: 'running',
          tag: 'السرعة والتحمل',
          title: 'فعاليات الجري والماراثون',
          image: './assets/visuals/event_marathon_running.jpg',
          accent: '#A81D47',
          points: [
            'تحديات السرعة والتحمل',
            'لقاءات مع المشاركين',
            'قصص ملهمة من العدائين',
            'تجارب الجمهور والعائلات',
          ],
        },
        {
          id: 'international',
          tag: 'البطولات العالمية',
          title: 'الفعاليات الرياضية الدولية',
          image: './assets/visuals/fans_of_the_world.jpg',
          accent: '#73112E',
          points: [
            'مقابلات متعددة الجنسيات',
            'تحديات ثقافية ورياضية',
            'التعرف على الرياضات المختلفة',
            'إبراز التنوع الثقافي',
          ],
        },
        {
          id: 'family',
          tag: 'المجتمع والشباب',
          title: 'الفعاليات الرياضية العائلية والمجتمعية',
          image: './assets/visuals/event_family_community.jpg',
          accent: '#9A1B40',
          points: [
            'تحديات عائلية ممتعة',
            'ألعاب جماعية تفاعلية',
            'مشاركة الأطفال والشباب',
            'محتوى ترفيهي يعكس روح المجتمع',
          ],
        },
      ],
    },
    digitalStrategy: {
      eyebrow: '07 — الاستراتيجية الرقمية للمحتوى',
      headline: 'العرض لا ينتهي بانتهاء الفعالية.',
      lead: 'تحويل كل فعالية إلى منظومة توزيع رقمي متعددة الصيغ تضمن استمرارية التفاعل والوصول.',
      streams: [
        {
          badge: 'المحتوى الرئيسي',
          title: 'الحلقة الرئيسية',
          items: ['حلقة رئيسية من 10 إلى 15 دقيقة مصممة للمنصات الرقمية الكبرى.'],
        },
        {
          badge: 'الانتشار السريع',
          title: 'المحتوى القصير',
          items: [
            'مقاطع Reels وTikTok وShorts',
            'تحديات مستقلة سريعة الإيقاع',
            'لحظات كوميدية عفوية',
            'إجابات الجمهور المميزة',
            'لقطات من خلف الكواليس',
          ],
        },
        {
          badge: 'تفاعل المجتمع الرقمي',
          title: 'المحتوى التفاعلي',
          items: [
            'استطلاعات رأي للجمهور',
            'أسئلة وتحديات مباشرة للمتابعين',
            'تصويت على الفائزين في التحديات',
            'تحديات يشارك فيها المتابعون عبر الإنترنت',
          ],
        },
      ],
      deliverablesTitle: 'المخرجات المقترحة لكل فعالية',
      deliverables: [
        { value: '1', label: 'حلقة رئيسية (10–15 دقيقة)' },
        { value: '8–12', label: 'مقطع فيديو قصير' },
        { value: '3–5', label: 'مقاطع تفاعلية' },
        { value: 'كواليس', label: 'محتوى خلف الكواليس' },
        { value: 'توثيق', label: 'تصوير فوتوغرافي وأبرز اللحظات' },
      ],
      deliverablesNote: 'وتُحدد المخرجات النهائية وفق حجم الفعالية وعدد أيام التصوير والاتفاق الإنتاجي.',
    },
    visualIdentity: {
      eyebrow: '08 — الهوية البصرية',
      headline: 'علامة ترفيه رياضية عالمية بهوية قطرية راسخة',
      overallFeelLabel: 'الطابع العام',
      overallFeel: 'علامة ترفيه رياضية عالمية ذات هوية قطرية واضحة ومعاصرة.',
      colorsTitle: 'لوحة الألوان الأساسية',
      colors: [
        { name: 'العنابي القطري', hex: '#8A1538', role: 'اللون الرئيسي المميز' },
        { name: 'الأبيض النقي', hex: '#FFFFFF', role: 'الوضوح والتباين العالي' },
        { name: 'الأسود العميق', hex: '#09090C', role: 'الخلفية السينمائية للبث' },
        { name: 'الرمادي الفحمي', hex: '#141419', role: 'العمق التحريري للواجهات' },
      ],
      directionTitle: 'التوجه البصري',
      directions: [
        'جرافيك رياضي ديناميكي',
        'خطوط جريئة وعالية الوضوح',
        'مونتاج سريع الإيقاع',
        'انتقالات حيوية معاصرة',
        'نظام موشن جرافيك احترافي',
      ],
      applicationsTitle: 'تطبيقات الهوية البصرية',
      applications: [
        'الموقع الإلكتروني',
        'مقدمات الفيديو',
        'منصات التواصل الاجتماعي',
        'جرافيك الحلقات',
        'عناوين المقدمين',
        'فواصل الفقرات',
        'الصور المصغرة للحلقات',
      ],
      brandCredit: 'تطوير الهوية البصرية ونظام الإنتاج بواسطة ProMedia',
    },
    whyGameOn: {
      eyebrow: '09 — القيمة الاستراتيجية',
      headline: 'لماذا GAME ON QATAR؟',
      values: [
        {
          num: '01',
          title: 'تفاعل الجمهور',
          description: 'تحويل الجمهور من مجرد مشاهد إلى مشارك أساسي في صناعة المحتوى.',
        },
        {
          num: '02',
          title: 'صورة قطر العالمية',
          description: 'إبراز قطر كوجهة تستضيف تجارب رياضية عالمية وتجمع ثقافات مختلفة.',
        },
        {
          num: '03',
          title: 'الإرث الرياضي',
          description: 'إظهار قيمة المنشآت الرياضية والبنية التحتية والإرث المستدام للفعاليات.',
        },
        {
          num: '04',
          title: 'جذب الشباب',
          description: 'تقديم الرياضة للشباب والأجيال الجديدة بطريقة ترفيهية قريبة منهم.',
        },
        {
          num: '05',
          title: 'الوصول الدولي',
          description: 'الوصول إلى جماهير متعددة الجنسيات من خلال المحتوى المرئي والتفاعلي.',
        },
        {
          num: '06',
          title: 'قيمة محتوى طويلة الأمد',
          description: 'إنتاج مكتبة محتوى قابلة للاستخدام والتوزيع بعد انتهاء الفعاليات، وفق حقوق الاستخدام المتفق عليها.',
        },
      ],
    },
    partnership: {
      eyebrow: '10 — الشراكة المقترحة',
      headline: 'نموذج التعاون المقترح',
      intro:
        'نقترح التعاون مع لجنة المشاريع والإرث لتطوير وإنتاج GAME ON QATAR كمنصة محتوى ترفيهي رياضي مصاحبة للفعاليات.',
      frameworkBadge: 'إطار تعاون مقترح — خاضع للدراسة والاتفاق',
      items: [
        'اعتماد البرنامج كمنصة ترفيهية مرتبطة بالفعاليات',
        'إتاحة التصوير في المواقع المعتمدة',
        'التنسيق مع الجهات المنظمة',
        'تسهيل الوصول إلى التجارب والمناطق الجماهيرية المسموح بالتصوير فيها',
        'توفير فرص لإجراء مقابلات مع المشاركين والضيوف بعد الحصول على الموافقات',
        'تطوير خطة محتوى خاصة بكل فعالية',
        'اعتماد الهوية البصرية وحقوق استخدام العلامات والشعارات',
        'نشر وتوزيع المحتوى عبر القنوات والمنصات المتفق عليها',
      ],
      disclaimer:
        'ملاحظة: تمثل البنود المذكورة أعلاه إطارًا مقترحًا للتعاون معروضًا للدراسة والمناقشة، ولا تعبر عن اتفاقية قائمة أو اعتماد مسبق.',
    },
    production: {
      eyebrow: '11 — منهجية الإنتاج',
      headline: 'مسار إنتاجي متكامل من أربع مراحل',
      lead: 'إدارة إنتاجية احترافية تتولاها ProMedia منذ الفكرة والتخطيط وحتى النشر والمتابعة.',
      phases: [
        {
          phase: 'المرحلة 01',
          title: 'التخطيط',
          items: [
            'دراسة طبيعة الفعالية',
            'تطوير فكرة الحلقة',
            'تحديد التحديات والفقرات',
            'إعداد خطة التصوير',
            'اعتماد المحتوى والتنسيق مع المنظمين',
          ],
        },
        {
          phase: 'المرحلة 02',
          title: 'الإنتاج والتصوير',
          items: [
            'تصوير البرنامج داخل الفعالية',
            'تصوير التحديات والمقابلات',
            'توثيق التجارب الجماهيرية',
            'إنتاج المواد الإضافية',
          ],
        },
        {
          phase: 'المرحلة 03',
          title: 'ما بعد الإنتاج',
          items: [
            'مونتاج الحلقة الرئيسية',
            'تصميم الهوية الجرافيكية',
            'إعداد النسخ القصيرة',
            'إضافة الترجمة عند الحاجة',
            'مراجعة واعتماد المحتوى',
          ],
        },
        {
          phase: 'المرحلة 04',
          title: 'التوزيع والمتابعة',
          items: [
            'نشر الحلقة الرئيسية',
            'توزيع المقاطع القصيرة',
            'إعادة توظيف المحتوى عبر المنصات',
            'متابعة الأداء والتفاعل',
          ],
        },
      ],
    },
    measurement: {
      eyebrow: '12 — قياس النجاح',
      headline: 'مؤشرات واضحة لتقييم الأداء',
      lead: 'سيتم تقييم أداء البرنامج من خلال مؤشرات دقيقة وشفافة تعكس الأثر الرقمي والميداني.',
      kpis: [
        { code: 'مؤشر 01', label: 'إجمالي المشاهدات' },
        { code: 'مؤشر 02', label: 'معدل الوصول إلى الجمهور' },
        { code: 'مؤشر 03', label: 'متوسط مدة المشاهدة' },
        { code: 'مؤشر 04', label: 'معدل التفاعل والمشاركة' },
        { code: 'مؤشر 05', label: 'عدد المشاركات وإعادة النشر' },
        { code: 'مؤشر 06', label: 'حجم المحتوى المنتج' },
        { code: 'مؤشر 07', label: 'تنوع الجنسيات والفئات المشاركة' },
        { code: 'مؤشر 08', label: 'تفاعل الجمهور داخل الفعاليات' },
      ],
      reportingNote: 'مع تقديم تقرير أداء بعد كل مرحلة أو فعالية وفق نطاق التعاون.',
    },
    future: {
      eyebrow: '13 — الرؤية المستقبلية',
      headline: 'من برنامج إلى منصة رياضية مستمرة',
      body: 'طموح GAME ON QATAR لا يتوقف عند فعالية واحدة. نطمح إلى تطويره ليصبح منصة ترفيهية رياضية مستمرة، ترافق الفعاليات الرياضية الكبرى في قطر، وتقدم محتوى متجددًا يجمع بين الجمهور والرياضة والثقافة والتجارب الإنسانية.',
      coreLabel: 'منظومة GAME ON QATAR',
      extensions: [
        {
          name: 'GAME ON QATAR',
          subtitle: 'البرنامج الرئيسي',
          description: 'الحلقات الرقمية الرئيسية بمدة 10 إلى 15 دقيقة من قلب الفعاليات الرياضية الكبرى في قطر.',
        },
        {
          name: 'GAME ON CHALLENGES',
          subtitle: 'سلسلة تحديات مستقلة',
          description: 'مواجهات رياضية وتحديات مهارية سريعة الإيقاع مخصصة للانتشار والتفاعل الجماهيري.',
        },
        {
          name: 'GAME ON FANS',
          subtitle: 'قصص ومقابلات جماهيرية',
          description: 'حكايات إنسانية ولقاءات عفوية تحتفي بشغف المشجعين من مختلف ثقافات العالم.',
        },
        {
          name: 'GAME ON BEHIND THE SCENES',
          subtitle: 'اكتشاف ما وراء الفعاليات',
          description: 'جولات خاصة داخل المنشآت والتقنيات وكواليس صناعة الفعاليات والإرث الرياضي.',
        },
      ],
    },
    finalMessage: {
      eyebrow: '14 — الرسالة الختامية',
      headline: 'GAME ON QATAR أكثر من مجرد برنامج.',
      subheadline: 'إنها احتفالية بالرياضة، والناس، والثقافة، والتجارب التي لا تُنسى.',
      paragraphs: [
        'نؤمن بأن كل فعالية رياضية تحمل قصة تستحق أن تُروى، ولكل مشجع صوت يستحق أن يُسمع، ولكل تجربة قدرة على إلهام الملايين.',
        'رسالتنا هي إحياء هذه القصص وإبراز الروح الإنسانية الكامنة خلف كل فعالية رياضية في قطر.',
      ],
      closingCta: 'لنجعل من كل فعالية قصة تستحق المشاركة.',
      tagline: 'رياضة. جمهور. تجارب.',
      presentedBy: 'تقديم: مازن، معاذ ومحمد الهجان',
      producedBy: 'الفكرة والإنتاج: ProMedia',
    },
  },
};
