import type { SiteContent } from './types';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://communityai.com';

export const sampleContent: SiteContent = {
  navigation: [
    { label: 'About', href: '/about' },
    { label: 'Events', href: '/events' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' }
  ],
  footer: {
    tagline: 'Making Artificial Intelligence Accessible to Everyone',
    newsletterHeading: 'Stay close to practical AI learning',
    newsletterText: 'Get workshop updates, research notes, and community resources.'
  },
  contact: {
    email: 'info@communityai.com',
    partnership: 'Partnership inquiries',
    volunteer: 'Volunteer inquiries',
    speaking: 'Speaking requests'
  },
  home: {
    headline: 'Making Artificial Intelligence Accessible to Everyone',
    subheading:
      'Community AI is a nonprofit organization helping individuals, entrepreneurs, educators, nonprofits, and small businesses learn, apply, and innovate with artificial intelligence.',
    cta: 'Join our community and discover how artificial intelligence can help you build skills, advance your career, and grow your organization.',
    features: [
      {
        title: 'AI Education',
        description:
          'Hands-on workshops that teach practical AI skills for work, business, and everyday life.'
      },
      {
        title: 'Applied Research',
        description:
          'Community-focused research on AI adoption, digital transformation, workforce development, and responsible AI.'
      },
      {
        title: 'Innovation',
        description:
          'Helping entrepreneurs and organizations leverage AI to launch businesses, automate workflows, and solve real-world problems.'
      }
    ]
  },
  about: {
    intro: [
      'Community AI is a not-for-profit organization dedicated to making artificial intelligence practical, accessible, and beneficial for everyone. We believe AI should empower people, not replace them.',
      'Through applied research, hands-on workshops, and community partnerships, we bridge the gap between emerging AI technologies and real-world impact.'
    ],
    mission:
      'To empower communities by advancing AI literacy, fostering innovation, and providing practical education that helps people build businesses, enhance careers, and solve real-world challenges.',
    vision:
      'A future where every individual and organization has the knowledge, confidence, and opportunity to use artificial intelligence ethically, responsibly, and effectively.',
    whatWeDo: [
      {
        title: 'AI Education',
        description:
          'We offer beginner to advanced workshops that teach practical AI skills for work, business, and everyday life.'
      },
      {
        title: 'Business Innovation',
        description:
          'We help entrepreneurs and small businesses leverage AI to improve productivity, automate workflows, build websites, create marketing content, and develop innovative products and services.'
      },
      {
        title: 'Career Development',
        description:
          'Our training programs help job seekers learn AI tools for resume writing, interview preparation, portfolio development, research, coding assistance, and workplace productivity.'
      },
      {
        title: 'Applied Research',
        description:
          'We conduct community-focused research on AI adoption, digital transformation, workforce development, responsible AI, and emerging technologies.'
      },
      {
        title: 'Community Outreach',
        description:
          'We collaborate with schools, universities, nonprofits, libraries, community organizations, and industry partners to increase AI awareness and digital inclusion.'
      }
    ],
    values: [
      'Accessibility and lifelong learning',
      'Innovation with purpose',
      'Responsible and ethical AI',
      'Collaboration and community',
      'Diversity and inclusion',
      'Evidence-based research',
      'Practical, real-world impact'
    ],
    audiences: [
      'Individuals exploring AI for personal growth',
      'Students preparing for future careers',
      'Job seekers building competitive skills',
      'Entrepreneurs launching new ventures',
      'Small and medium-sized businesses',
      'Nonprofit organizations',
      'Educators and researchers',
      'Community groups and public institutions'
    ],
    join: [
      "Whether you're taking your first steps with AI or looking to integrate advanced AI solutions into your organization, Community AI provides the knowledge, resources, and support to help you succeed.",
      "Together, we're building a future where AI creates opportunities for everyone."
    ]
  },
  eventsPage: {
    heading: 'Learn, Connect, and Innovate',
    introduction:
      'Community AI hosts educational events throughout the year to help individuals and organizations build practical AI skills and stay informed about emerging technologies.'
  },
  blogPage: {
    heading: 'Community AI Blog',
    introduction:
      'Insights, tutorials, research, and practical guidance to help individuals and organizations make the most of artificial intelligence.',
    categories: [
      'AI Tutorials',
      'Small Business',
      'Job Search',
      'Research',
      'Responsible AI',
      'Community Stories'
    ]
  },
  events: [
    {
      title: 'AI for Beginners',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
      date: '2026-09-12',
      location: 'Community Learning Lab',
      description: 'A welcoming workshop for anyone taking their first steps with practical AI tools.',
      registrationUrl: '/contact'
    },
    {
      title: 'AI for Job Seekers',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      date: '2026-10-03',
      location: 'Online',
      description:
        'Learn how to use AI for resumes, interview preparation, portfolios, and workplace productivity.',
      registrationUrl: '/contact'
    },
    {
      title: 'AI for Small Business',
      image:
        'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80',
      date: '2026-10-24',
      location: 'Innovation Center',
      description:
        'Practical strategies for automation, customer communication, marketing, and operations.',
      registrationUrl: '/contact'
    },
    {
      title: 'Build Your Website with AI',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      date: '2026-11-07',
      location: 'Community AI Studio',
      description: 'A hands-on session for creating, improving, and launching websites with AI support.',
      registrationUrl: '/contact'
    },
    {
      title: 'Responsible AI',
      image:
        'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
      date: '2026-11-21',
      location: 'Public Library Auditorium',
      description:
        'Explore ethical AI practices, privacy, bias, transparency, and responsible adoption.',
      registrationUrl: '/contact'
    },
    {
      title: 'Community AI Research Talks',
      image:
        'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
      date: '2026-12-05',
      location: 'University Partnership Hall',
      description:
        'Short research presentations on AI adoption, workforce development, and digital inclusion.',
      registrationUrl: '/contact'
    }
  ],
  posts: [
    {
      title: 'A Practical Guide to Starting with AI',
      slug: 'a-practical-guide-to-starting-with-ai',
      image:
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
      author: 'Community AI Research Team',
      date: '2026-08-18',
      readingTime: '6 min read',
      tags: ['AI Tutorials', 'Responsible AI'],
      excerpt: 'A plain-language guide to choosing tools, setting goals, and building useful habits.',
      body: [
        {
          _type: 'block',
          _key: 'start-1',
          style: 'normal',
          children: [
            {
              _type: 'span',
              _key: 'start-1-span',
              text: 'Getting started with AI works best when you begin with a practical goal, not a tool list. Choose one recurring task, define what a good outcome looks like, and use AI to draft, compare, summarize, or organize your work.'
            }
          ],
          markDefs: []
        },
        {
          _type: 'block',
          _key: 'start-2',
          style: 'normal',
          children: [
            {
              _type: 'span',
              _key: 'start-2-span',
              text: 'For most people, the strongest first habits are simple: write clear instructions, provide examples, review outputs carefully, and keep sensitive information out of public tools unless your organization has approved them.'
            }
          ],
          markDefs: []
        },
        {
          _type: 'block',
          _key: 'start-3',
          style: 'normal',
          children: [
            {
              _type: 'span',
              _key: 'start-3-span',
              text: 'Community AI workshops focus on this kind of applied learning, helping participants build confidence through real workflows rather than abstract demonstrations.'
            }
          ],
          markDefs: []
        }
      ],
      seoTitle: 'A Practical Guide to Starting with AI',
      seoDescription: 'Learn the safest and most practical first steps for using AI tools.'
    },
    {
      title: 'How Small Businesses Can Automate Repetitive Work',
      slug: 'how-small-businesses-can-automate-repetitive-work',
      image:
        'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80',
      author: 'Community AI',
      date: '2026-08-29',
      readingTime: '7 min read',
      tags: ['Small Business', 'AI Tutorials'],
      excerpt: 'A workflow-first approach to using AI for operations, marketing, and service.',
      body: [
        {
          _type: 'block',
          _key: 'business-1',
          style: 'normal',
          children: [
            {
              _type: 'span',
              _key: 'business-1-span',
              text: 'Small businesses get the most value from AI when they start with repetitive, low-risk work. Common examples include drafting email replies, organizing customer notes, creating first-pass social posts, and turning meeting notes into action items.'
            }
          ],
          markDefs: []
        },
        {
          _type: 'block',
          _key: 'business-2',
          style: 'normal',
          children: [
            {
              _type: 'span',
              _key: 'business-2-span',
              text: 'A good automation plan maps the workflow first: what triggers the task, what information is needed, who reviews the output, and where the final work should be stored. AI should reduce friction while keeping people in control of judgment and quality.'
            }
          ],
          markDefs: []
        },
        {
          _type: 'block',
          _key: 'business-3',
          style: 'normal',
          children: [
            {
              _type: 'span',
              _key: 'business-3-span',
              text: 'Community AI helps entrepreneurs identify these opportunities and build practical systems that are useful, responsible, and easy to maintain.'
            }
          ],
          markDefs: []
        }
      ],
      seoTitle: 'AI Automation for Small Business',
      seoDescription: 'Discover practical AI automation ideas for small business teams.'
    },
    {
      title: 'Using AI to Strengthen Your Job Search',
      slug: 'using-ai-to-strengthen-your-job-search',
      image:
        'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
      author: 'Community AI Career Lab',
      date: '2026-09-09',
      readingTime: '5 min read',
      tags: ['Job Search', 'Community Stories'],
      excerpt: 'Practical prompts and review habits for resumes, interviews, and portfolios.',
      body: [
        {
          _type: 'block',
          _key: 'career-1',
          style: 'normal',
          children: [
            {
              _type: 'span',
              _key: 'career-1-span',
              text: 'AI can support a job search by helping you clarify your experience, tailor application materials, and practice interview answers. The best results still come from your own evidence: projects, outcomes, responsibilities, and examples.'
            }
          ],
          markDefs: []
        },
        {
          _type: 'block',
          _key: 'career-2',
          style: 'normal',
          children: [
            {
              _type: 'span',
              _key: 'career-2-span',
              text: 'Use AI as a reviewer and coach. Ask it to identify unclear bullet points, suggest stronger verbs, compare your resume to a job description, or generate practice questions. Then revise the output so it sounds like you and remains accurate.'
            }
          ],
          markDefs: []
        },
        {
          _type: 'block',
          _key: 'career-3',
          style: 'normal',
          children: [
            {
              _type: 'span',
              _key: 'career-3-span',
              text: 'Community AI career programs teach job seekers how to use these tools thoughtfully while building confidence for real workplace conversations.'
            }
          ],
          markDefs: []
        }
      ],
      seoTitle: 'Using AI for Job Search Success',
      seoDescription: 'Use AI responsibly to improve resumes, interviews, and career preparation.'
    }
  ]
};
