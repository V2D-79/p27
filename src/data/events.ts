export type EventCategory = "central" | "departmental";

export interface EventItem {
  id: string;
  index: number;
  title: string;
  category: EventCategory;
  categoryLabel: string;
  shortDescription: string;
  description: string[];
  date: string;
  venue: string;
  time: string;
  teamSize: string;
  fee: string;
  prize: { label: string; amount: string }[];
  rules: string[];
  coordinators: { name: string; phone: string }[];
  accommodation: string;
  registrationLink?: string;
  problemStatementLink?: string;
}

// PIONEER 2K27 - Central Events (7th March 2027)
export const EVENTS: EventItem[] = [
  // 1. PRAKALP - Project Innovation & Startup Competition
  {
    id: "prakalp-2027",
    index: 1,
    title: "PRAKALP",
    category: "central",
    categoryLabel: "Project Innovation",
    shortDescription: "PRAKALP is a Project Innovation & Startup Idea Competition where students can present their innovative ideas, projects, or startup concepts.",
    description: [
      "PRAKALP is a Project Innovation & Startup Idea Competition where students can present their innovative ideas, projects, or startup concepts. Participants can showcase their ideas through a working model, prototype, software simulation, or poster and pitch them before experts.",
      "The event provides a platform for students to present creative ideas, get expert feedback, compete within their domain, win prizes, and receive incubation and startup support from KIT's IRF.",
    ],
    date: "March 7, 2027",
    venue: "KIT College of Engineering, Kolhapur",
    time: "9:00 AM onwards",
    teamSize: "2 - 6 Members",
    fee: "₹200 per Participant",
    prize: [
      { label: "1st Prize", amount: "₹60,000" },
      { label: "2nd Prize", amount: "₹45,000" },
      { label: "3rd Prize", amount: "₹30,000" },
      { label: "Total Prize Pool", amount: "₹1,35,000" },
    ],
    rules: [
      "Open for Diploma, UG & PG (MCA) Students Innovations/Startups",
      "Valid College/University ID Card is Mandatory",
      "Team Size: Min. 2 to Max. 6 Members",
      "Idea/Innovation Pitching Mode: Working Model/Software Simulation/Experimental Setup/Poster/Prototype",
      "Abstract: Max. 300 Words (Including but Not Limited to Idea/Feasibility/Business/Scope/Scalability, etc.)",
      "Send Abstract to Email: kitcoekprakalp@gmail.com (Format: Name_College_Domain_Title)",
      "Abstract Submission Deadline: 3rd March 2027",
      "Registration Fee: ₹200 per Participant (Accommodation and Food for Outstation Participants Excluded)",
      "Prizes will be Awarded separately for each Domain",
      "Incubation Support at KIT's IRF for Winners & interested Innovators/Startups",
    ],
    coordinators: [
      { name: "Prof. Arun Desai", phone: "+91 9881755447" },
      { name: "Sameer Punaskar", phone: "+91 9970801689" },
      { name: "Tushar Gangadhare", phone: "+91 7058626818" },
      { name: "Sanskruti Kuchnure", phone: "+91 8767958037" },
    ],
    accommodation: "Accommodation and food for outstation participants excluded in registration fee. Contact coordinators for arrangements.",
    registrationLink: "https://pages.razorpay.com/pioneer2027",
    problemStatementLink: "#",
  },

  // 2. ABHIVYAKTI - Paper Presentation
  {
    id: "abhivyakti-2027",
    index: 2,
    title: "ABHIVYAKTI",
    category: "central",
    categoryLabel: "Paper Presentation",
    shortDescription: "The Paper Presentation event provides a platform for students to present original research ideas and technical papers and receive constructive feedback from experts and faculty.",
    description: [
      "ABHIVYAKTI provides a platform for students to present original research ideas and technical papers. The event covers both Circuit Domain and Non-Circuit Domain themes, allowing participants to explore diverse engineering topics.",
      "Circuit Domain themes include Cybersecurity, Blockchain, IoT, Semiconductors, Machine Learning in EDA, and AI in Life Sciences. Non-Circuit Domain covers GIS in Civil Services, Robotics, Sustainable Power Systems, Industry 5.0/4.0, Green Engineering, and other recent trends.",
    ],
    date: "March 7, 2027",
    venue: "KIT College of Engineering, Kolhapur",
    time: "9:30 AM onwards",
    teamSize: "Max 4 Members",
    fee: "₹200 per Participant",
    prize: [
      { label: "1st Prize", amount: "₹30,000" },
      { label: "2nd Prize", amount: "₹20,000" },
      { label: "Total Prize Pool", amount: "₹50,000" },
    ],
    rules: [
      "Paper must be in IEEE format",
      "Interdisciplinary technical content mandatory",
      "Submit paper to: kitcoekabhivyakti@gmail.com (Subject format: Name_College_Topic Name)",
      "Submission Deadline: 3rd March 2027",
      "Group Size: Min 1 participant - Max 4 participants",
      "Reg. Fee: ₹200 per Participant (Non-Refundable)",
      "Publication: Selected papers, after peer review, will be published in an ISSN-registered Book Proceedings",
      "Winner Benefit: Opportunity to present paper at an International Conference",
      "Prizes will be awarded separately for each domain",
    ],
    coordinators: [
      { name: "Dr. Ganesh Kamble", phone: "+91 9822915789" },
      { name: "Akash Manwar", phone: "+91 9322842490" },
      { name: "Riya Pawaskar", phone: "+91 9529323628" },
    ],
    accommodation: "Accommodation included for outstation participants. Contact coordinators for details.",
    registrationLink: "https://pages.razorpay.com/pioneer2027",
    problemStatementLink: "#",
  },

  // 3. Online Gaming - Battle Blitz
  {
    id: "battle-blitz-2027",
    index: 3,
    title: "Battle Blitz",
    category: "central",
    categoryLabel: "Online Gaming Competition",
    shortDescription: "Battle-Blitz is a national-level Free Fire online gaming competition featuring squad-based Battle Royale matches, organized under Pioneer 2K27 at KITCoEK.",
    description: [
      "Battle-Blitz is a national-level Free Fire online gaming competition featuring squad-based Battle Royale matches. The event includes an online qualifying round followed by an offline LAN finale, offering prizes up to ₹20,000 and participation certificates for all players.",
      "There will be two rounds: Qualifying round (Online mode) on 1st March 2027. As per rules of qualification, qualified teams are shortlisted for finale. Final round will be offline mode at KITCoEK on 7th March 2027.",
    ],
    date: "March 7, 2027 (Finals)",
    venue: "KIT College of Engineering, Kolhapur",
    time: "10:00 AM onwards",
    teamSize: "4 Members (Squad)",
    fee: "₹800 per Squad",
    prize: [
      { label: "Total Prize Pool", amount: "Up to ₹20,000" },
    ],
    rules: [
      "Squad entry is compulsory (4 Members)",
      "One or two Reserved members are allowed",
      "Entry fees will be ₹800",
      "Qualifying round (Online mode) on 1st March 2027",
      "As per rules of qualification, Qualified teams are shortlisted for finale",
      "Final round will be offline mode at KITCoEK on 7th March 2027",
    ],
    coordinators: [
      { name: "Dr. Pradeep Khot", phone: "+91 8208269454" },
      { name: "Mr. Mahesh Patil", phone: "+91 9657501233" },
      { name: "Mr. Digvijay Rajput", phone: "+91 9763738262" },
    ],
    accommodation: "Accommodation included for outstation participants in finals.",
    registrationLink: "https://pages.razorpay.com/pioneer2027",
    problemStatementLink: "#",
  },

  // Placeholder departmental events (you can add more events here and they will automatically appear)
  {
    id: "event-04",
    index: 4,
    title: "[Departmental Event Name]",
    category: "departmental",
    categoryLabel: "[Department Name]",
    shortDescription: "[Short Event Description — two lines of placeholder copy here.]",
    description: [
      "[Event Description — a paragraph of placeholder copy describing the event goes here.]",
      "[Second paragraph — additional placeholder copy about format, rounds and judging goes here.]",
    ],
    date: "[Event Date]",
    venue: "[Venue Name]",
    time: "[Start Time]",
    teamSize: "[Team Size]",
    fee: "[Registration Fee]",
    prize: [
      { label: "1st Prize", amount: "[Prize Amount]" },
      { label: "2nd Prize", amount: "[Prize Amount]" },
      { label: "3rd Prize", amount: "[Prize Amount]" },
    ],
    rules: [
      "[Rule placeholder — first rule of the event goes here.]",
      "[Rule placeholder — second rule of the event goes here.]",
      "[Rule placeholder — third rule of the event goes here.]",
      "[Rule placeholder — fourth rule of the event goes here.]",
    ],
    coordinators: [
      { name: "[Coordinator Name]", phone: "[Contact Number]" },
      { name: "[Coordinator Name]", phone: "[Contact Number]" },
    ],
    accommodation: "[Accommodation Information — placeholder copy about stay options goes here.]",
  },
  {
    id: "event-05",
    index: 5,
    title: "[Departmental Event Name]",
    category: "departmental",
    categoryLabel: "[Department Name]",
    shortDescription: "[Short Event Description — two lines of placeholder copy here.]",
    description: [
      "[Event Description — a paragraph of placeholder copy describing the event goes here.]",
      "[Second paragraph — additional placeholder copy about format, rounds and judging goes here.]",
    ],
    date: "[Event Date]",
    venue: "[Venue Name]",
    time: "[Start Time]",
    teamSize: "[Team Size]",
    fee: "[Registration Fee]",
    prize: [
      { label: "1st Prize", amount: "[Prize Amount]" },
      { label: "2nd Prize", amount: "[Prize Amount]" },
      { label: "3rd Prize", amount: "[Prize Amount]" },
    ],
    rules: [
      "[Rule placeholder — first rule of the event goes here.]",
      "[Rule placeholder — second rule of the event goes here.]",
      "[Rule placeholder — third rule of the event goes here.]",
      "[Rule placeholder — fourth rule of the event goes here.]",
    ],
    coordinators: [
      { name: "[Coordinator Name]", phone: "[Contact Number]" },
      { name: "[Coordinator Name]", phone: "[Contact Number]" },
    ],
    accommodation: "[Accommodation Information — placeholder copy about stay options goes here.]",
  },
  {
    id: "event-06",
    index: 6,
    title: "[Departmental Event Name]",
    category: "departmental",
    categoryLabel: "[Department Name]",
    shortDescription: "[Short Event Description — two lines of placeholder copy here.]",
    description: [
      "[Event Description — a paragraph of placeholder copy describing the event goes here.]",
      "[Second paragraph — additional placeholder copy about format, rounds and judging goes here.]",
    ],
    date: "[Event Date]",
    venue: "[Venue Name]",
    time: "[Start Time]",
    teamSize: "[Team Size]",
    fee: "[Registration Fee]",
    prize: [
      { label: "1st Prize", amount: "[Prize Amount]" },
      { label: "2nd Prize", amount: "[Prize Amount]" },
      { label: "3rd Prize", amount: "[Prize Amount]" },
    ],
    rules: [
      "[Rule placeholder — first rule of the event goes here.]",
      "[Rule placeholder — second rule of the event goes here.]",
      "[Rule placeholder — third rule of the event goes here.]",
      "[Rule placeholder — fourth rule of the event goes here.]",
    ],
    coordinators: [
      { name: "[Coordinator Name]", phone: "[Contact Number]" },
      { name: "[Coordinator Name]", phone: "[Contact Number]" },
    ],
    accommodation: "[Accommodation Information — placeholder copy about stay options goes here.]",
  },
];

export const EVENT_CATEGORIES = ["all", "central", "departmental"] as const;
export type EventFilter = (typeof EVENT_CATEGORIES)[number];
