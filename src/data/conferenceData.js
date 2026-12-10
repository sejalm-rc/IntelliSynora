// ============================================================
//  EDIT THIS FILE to change conference information.
//  Anything marked "To be announced" is a placeholder.
// ============================================================
import {
  Brain, Cpu, Sparkles, MessageSquareText, ScanEye, Bot, Database, ShieldCheck,
  HeartPulse, Radio, Lock, Leaf, Mic, FileText, Users, MessagesSquare,
  Handshake, Lightbulb,
} from "lucide-react";

export const conference = {
  name: "IntelliSynora",
  year: "2027",
  shortName: "IntelliSynora 2027",
  fullName: "International Conference on Artificial Intelligence and Machine Learning",
  tagline: "Connecting Intelligence. Advancing Innovation.",
  theme: "Advancing Intelligent Systems for a Smarter and Sustainable Future.",
  intro:
    "A forum for researchers, academicians, industry professionals and students to share research, exchange ideas and build collaborations across artificial intelligence and machine learning.",

  // Countdown: use an ISO date such as "2027-03-18T09:00:00".
  // While this is empty, the countdown shows "Coming Soon".
  startDate: "",
  dateText: "Dates to be announced",
  location: "Venue to be announced",
  format: "Format to be announced (in-person, online or hybrid)",

  // Paste your paper submission system link here (EasyChair, CMT, etc.).
  // While empty, "Submit Your Paper" buttons open the Call for Papers page.
  submissionUrl: "",

  email: "To Be Announced",
  phone: "To Be Announced",
  address: "To Be Announced",
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Conference Tracks", to: "/conference-tracks" },
  { label: "Committee", to: "/committee" },
  { label: "Call for Papers", to: "/call-for-papers" },
  { label: "Registration", to: "/registration" },
  { label: "Contact", to: "/contact" },
];

// Social links: replace "#" with real URLs.
export const socialLinks = [
  { label: "LinkedIn", url: "#", icon: "linkedin" },
  { label: "X (Twitter)", url: "#", icon: "twitter" },
  { label: "YouTube", url: "#", icon: "youtube" },
  { label: "Facebook", url: "#", icon: "facebook" },
];

export const highlights = [
  { icon: Mic, title: "International keynote sessions", text: "Invited talks on where AI research is heading." },
  { icon: FileText, title: "Technical research presentations", text: "Peer-reviewed papers presented in parallel sessions." },
  { icon: Users, title: "Industry and academic networking", text: "Meet people working on the same problems you are." },
  { icon: MessagesSquare, title: "Panel discussions", text: "Open conversations on practice, policy and ethics." },
  { icon: Handshake, title: "Research collaboration", text: "Find co-authors, mentors and project partners." },
  { icon: Lightbulb, title: "Emerging technology discussions", text: "Early-stage ideas, demos and new directions." },
];

export const tracks = [
  { icon: Brain, title: "Artificial Intelligence and Intelligent Systems", text: "Reasoning, planning and intelligent agents.", topics: ["Knowledge representation", "Multi-agent systems", "Intelligent decision support", "Neuro-symbolic methods"] },
  { icon: Cpu, title: "Machine Learning and Deep Learning", text: "Algorithms, architectures and training methods.", topics: ["Supervised and unsupervised learning", "Reinforcement learning", "Neural architectures", "Optimization and regularization"] },
  { icon: Sparkles, title: "Generative AI and Large Language Models", text: "Foundation models, prompting and fine-tuning.", topics: ["Transformer architectures", "Retrieval-augmented generation", "Fine-tuning and alignment", "Multimodal generation"] },
  { icon: MessageSquareText, title: "Natural Language Processing", text: "Language understanding and generation.", topics: ["Machine translation", "Question answering", "Low-resource languages", "Sentiment and text mining"] },
  { icon: ScanEye, title: "Computer Vision and Image Processing", text: "Seeing, recognizing and interpreting images.", topics: ["Object detection", "Image segmentation", "Video understanding", "Medical and remote imaging"] },
  { icon: Bot, title: "Robotics and Autonomous Systems", text: "Perception, control and autonomy.", topics: ["Robot learning", "Autonomous vehicles", "Human-robot interaction", "Swarm robotics"] },
  { icon: Database, title: "Data Science and Big Data Analytics", text: "Insight from large and complex data.", topics: ["Scalable analytics", "Data mining", "Time-series forecasting", "Data engineering for ML"] },
  { icon: ShieldCheck, title: "Explainable AI and Responsible AI", text: "Transparent, fair and accountable models.", topics: ["Model interpretability", "Fairness and bias", "Privacy-preserving learning", "AI governance"] },
  { icon: HeartPulse, title: "AI in Healthcare and Education", text: "Applied AI for people and learning.", topics: ["Clinical decision support", "Medical image analysis", "Adaptive learning systems", "Educational analytics"] },
  { icon: Radio, title: "Edge AI and Internet of Things", text: "Intelligence on small, connected devices.", topics: ["TinyML", "Federated learning", "Sensor data analytics", "Low-power inference"] },
  { icon: Lock, title: "AI for Cybersecurity", text: "Detecting and defending with machine learning.", topics: ["Intrusion detection", "Malware analysis", "Adversarial machine learning", "Threat intelligence"] },
  { icon: Leaf, title: "Sustainable AI and Smart Technologies", text: "Efficient AI for smart cities and climate.", topics: ["Energy-efficient models", "Smart grids and cities", "Climate and agriculture AI", "Green computing"] },
];

// Placeholder speakers. Replace with confirmed speakers only.
export const speakers = [1, 2, 3, 4].map((n) => ({
  name: `Keynote Speaker ${n}`,
  designation: "Designation to be announced",
  institution: "Institution to be announced",
  expertise: "Area of expertise to be announced",
  image: "", // e.g. "/speakers/jane-doe.jpg" (put the file in /public/speakers)
}));

export const importantDates = [
  { label: "Abstract submission deadline", date: "To Be Announced" },
  { label: "Full paper submission deadline", date: "To Be Announced" },
  { label: "Notification of acceptance", date: "To Be Announced" },
  { label: "Camera-ready paper submission", date: "To Be Announced" },
  { label: "Registration deadline", date: "To Be Announced" },
  { label: "Conference dates", date: "To Be Announced" },
];

export const submissionGuidelines = [
  "Submit original work that has not been published or submitted elsewhere.",
  "Follow the paper template provided on this website once it is released.",
  "Prepare your paper for double-blind review: remove author names and affiliations from the submitted file.",
  "Papers are reviewed for originality, technical quality, clarity and relevance.",
  "At least one author of each accepted paper must register and present.",
];

export const audiences = [
  "Researchers", "Faculty members", "Industry professionals", "Postgraduate students",
];

export const reviewSteps = [
  { title: "Submit", text: "Authors upload an abstract or full paper through the submission system." },
  { title: "Screen", text: "The program committee checks scope, originality and format." },
  { title: "Review", text: "Expert reviewers evaluate each paper and give written feedback." },
  { title: "Decide", text: "Authors are notified of the decision and any revisions needed." },
  { title: "Present", text: "Accepted papers are presented and prepared for the proceedings." },
];

export const publicationNotes = [
  "All submissions go through peer review. Acceptance depends on the reviewers' evaluation.",
  "Publication partners and indexing details will be announced only after they are confirmed.",
  "Selected papers may be invited to extended versions in partner journals or proceedings, subject to those publishers' own review.",
];

export const publicationPartners = [
  "Proceedings publisher: to be announced",
  "Journal partner: to be announced",
  "Indexing details: to be announced",
];

export const partners = [
  { group: "Organizing institutions", names: ["Institution name", "Institution name"] },
  { group: "Academic partners", names: ["Partner name", "Partner name"] },
  { group: "Technical partners", names: ["Partner name", "Partner name"] },
  { group: "Publication partners", names: ["Partner name", "Partner name"] },
];

export const committee = [
  { role: "Patrons", members: ["Name to be announced", "Name to be announced"] },
  { role: "General chairs", members: ["Name to be announced", "Name to be announced"] },
  { role: "Technical program chairs", members: ["Name to be announced", "Name to be announced", "Name to be announced"] },
  { role: "Publication chairs", members: ["Name to be announced", "Name to be announced"] },
  { role: "Organizing committee", members: ["Name to be announced", "Name to be announced", "Name to be announced", "Name to be announced"] },
  { role: "International advisory board", members: ["Name to be announced", "Name to be announced", "Name to be announced", "Name to be announced"] },
];

export const registrationCategories = [
  { title: "Student author", fee: "Fee to be announced", note: "Full-time students presenting a paper." },
  { title: "Academic author", fee: "Fee to be announced", note: "Faculty and researchers presenting a paper." },
  { title: "Industry author", fee: "Fee to be announced", note: "Professionals presenting a paper." },
  { title: "Listener / attendee", fee: "Fee to be announced", note: "Attend sessions without presenting." },
  { title: "International participant", fee: "Fee to be announced", note: "Participants registering from outside the host country." },
];

export const registrationIncludes = [
  "Access to all keynote and technical sessions",
  "Conference materials",
  "Refreshments (in-person format, if applicable)",
  "Certificate of participation or presentation",
];

export const faqs = [
  { q: "Who can participate?", a: "Researchers, faculty members, industry professionals and students interested in artificial intelligence and machine learning are welcome to attend. Eligibility details for paper submission are listed on the Call for Papers page." },
  { q: "How do I submit a paper?", a: "Papers are submitted through the online submission system. The link and the paper template will be published here once the call for papers opens." },
  { q: "How do I register?", a: "Choose your category on the Registration page and complete the registration form. Final fees and payment instructions will be announced." },
  { q: "Can I attend without presenting a paper?", a: "Yes. Listener registration is available for people who want to attend sessions without presenting." },
  { q: "Will I receive a certificate?", a: "Certificate details will be confirmed by the organizing committee. Presenters and participants are expected to receive certificates." },
  { q: "Will accepted papers be published?", a: "Publication depends on peer review and on the publication partners, which are not confirmed yet. We will announce them on this website when they are final." },
];

// Used by every "Submit Your Paper" button.
export const submitLink = conference.submissionUrl
  ? { href: conference.submissionUrl }
  : { to: "/call-for-papers" };