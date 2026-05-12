import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  HeartPulse,
  Hotel,
  Landmark,
  Plane,
  ShieldCheck,
  Store,
  Tractor,
  UsersRound,
  Wrench,
} from "lucide-react";
import type {
  CompanyInfo,
  Country,
  DocumentRequirement,
  JobCategory,
  NavLink,
  RecruitmentStage,
  Service,
  Stat,
} from "@/types";

export const siteConfig = {
  url: "https://www.indigomanpower.com",
  language: "en-PK",
  region: "PK-PB",
  city: "Gujranwala",
  coordinates: "32.1877;74.1945",
  icbm: "32.1877, 74.1945",
};

export const companyInfo: CompanyInfo = {
  name: "IndiGo Manpower Promoters",
  license: "OP & HRD / 5176 / SKT",
  ceo: "Rana Khalid Parvez Khan",
  ceoPhone: "+92 300 2039091",
  uan: "111-786-788",
  phone1: "+92 55 37 30 255",
  phone2: "+92 55 37 30 256",
  mobile: "+92 300 86 22 907",
  email: "info@indigomanpower.com",
  address: "Office #37, Jinnah Stadium, Gujranwala, Punjab, Pakistan",
  website: "www.indigomanpower.com",
  whatsappUrl:
    "https://wa.me/923008622907?text=Hello%20IndiGo%20Manpower%2C%20I%20need%20information%20about%20overseas%20opportunities.",
};

export const countriesServed: Country[] = [
  {
    name: "Saudi Arabia",
    slug: "saudi-arabia",
    href: "/recruit/saudi-arabia",
    summary: "High-volume recruitment for hospitality, construction, engineering, healthcare, and facility operations.",
  },
  {
    name: "Qatar",
    slug: "qatar",
    href: "/recruit/qatar",
    summary: "Structured hiring support for employers seeking screened Pakistani talent across priority sectors.",
  },
  {
    name: "Bahrain",
    slug: "bahrain",
    href: "/recruit/bahrain",
    summary: "Reliable manpower deployment with documentation, medical, visa, and travel coordination.",
  },
  {
    name: "Oman",
    slug: "oman",
    href: "/recruit/oman",
    summary: "End-to-end recruitment for trade, technical, security, agricultural, and service roles.",
  },
  {
    name: "UAE",
    slug: "uae",
    href: "/recruit/uae",
    summary: "Premium recruitment services for employers across hospitality, retail, office, and skilled labor markets.",
  },
];

export const navigationLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/services" },
  { label: "Jobs", href: "/jobs" },
  {
    label: "Recruit Talent",
    href: "/recruit/saudi-arabia",
    children: countriesServed.map((country) => ({
      label: country.name,
      href: country.href,
    })),
  },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const recruitmentStages: RecruitmentStage[] = [
  { step: "01", title: "Permission Request from Protector Office" },
  { step: "02", title: "Job Advertisement" },
  { step: "03", title: "Screening" },
  { step: "04", title: "Medical Examination" },
  { step: "05", title: "Tests and Interviews" },
  { step: "06", title: "Shortlisting & Document Verification" },
  { step: "07", title: "Fingerprint Scanning" },
  { step: "08", title: "VISA Endorsement Process" },
  { step: "09", title: "Reservation and Ticketing" },
];

export const jobCategories: JobCategory[] = [
  {
    title: "Hotel/Restaurant",
    roles: [
      "Manager",
      "Asst. Manager",
      "Restaurant Captain",
      "Waiters",
      "Stewards",
      "Accountant",
      "Fast Food Crew",
      "Sales & Marketing",
      "Watchman",
      "Housekeeper/Cleaners",
      "Dishwasher",
      "Laundry Man",
      "Service Man",
      "Room Boy",
      "Trolley Helper/Bell Boy",
      "Cooks (Continental/Chinese/Indian/Arabic)",
      "Food & Beverage Manager",
      "Food & Beverage Controller",
      "Cashier/Bakers/Barman",
      "Security Guard/Officer",
      "Kitchen Helper",
    ],
  },
  {
    title: "Medical & Healthcare",
    roles: [
      "Consultant/Specialist/Resident Doctors",
      "Bio Medical Engineers",
      "Technicians/Technologists",
      "Pharmacists",
      "Nurses",
      "Dentist",
    ],
  },
  {
    title: "Building/Construction",
    roles: [
      "Construction Group/Labor",
      "Carpenters (Finishing & Shuttering)",
      "Mason - Construction Helpers",
      "Plumbers",
      "Welders",
      "GYSM Fitter",
      "Painters (Spray/Wall)",
      "Mason Tile/Marble Fitters",
      "Steel Fixers & Pipe Fitters",
      "Electricians",
      "Electronic Technicians",
      "Mason - Brick Layers",
    ],
  },
  {
    title: "Engineering",
    roles: [
      "Project Manager/Engineer",
      "Land Surveyor",
      "Mason/Tile Fixer",
      "Civil Helper/Laborers",
      "Electrical Engineer",
      "Cable Joiner H.T.",
      "Iron Worker/Structural",
      "Fabrication & Erection Rigger",
      "Sand Blaster",
      "Civil Engineers",
      "Carpenter",
      "Plaster/Plumber",
      "Millwright Fitter",
      "Foreman & Electrical",
      "Welding Engineer",
      "Tank Fitter",
      "Painter (Spray)",
      "Insulator",
      "Foreman & Civil/Plumbing",
      "Concrete Finisher",
      "Architectural",
      "QC/Safety/Piping Engineer",
      "Iron Worker Rebar Bending & Fixing",
      "Electrician/Electrical Helper",
      "Foreman Piping/Rigging/Scaffolders",
      "Welder TIG & Arc Structural",
      "Pipe Fitter/Fabricator",
    ],
  },
  {
    title: "Office/Personal Management",
    roles: [
      "Office Manager",
      "Asst. Manager",
      "Accountant",
      "Cashier",
      "Manager Marketing",
      "Sales",
      "Admin",
      "Computer Programmer",
      "Computer Operator",
      "Clerk",
      "Typist",
      "Data Entry Operator",
      "Secretary",
      "Storekeeper",
      "Purchaser",
      "Sales Man",
      "Office Boy",
      "Tea Boy",
    ],
  },
  {
    title: "Agriculture",
    roles: ["Gardener", "Farmer", "Fish/Chicken Cleaning and Cutting"],
  },
  {
    title: "Security Guard",
    roles: ["Watch Man", "Body Guard", "Security Supervisor", "Civil Security Guard"],
  },
  {
    title: "Supermarket",
    roles: [
      "Checkout Cashiers",
      "Shelves Rack Organizers",
      "Trolley Boys",
      "Cleaners",
      "Loading & Unloading Labor/Helper",
      "Salesman",
    ],
  },
];

export const documentRequirements: DocumentRequirement[] = [
  {
    title: "Demand Letter",
    description:
      "Addressed to IndiGo Manpower Promoters (License OP & HRD / 5176 / SKT). Must include: number of workers, job nature and category, salary, duty hours, food and accommodation terms, overtime, transport, insurance, residence permit. Signed by authorized person, company seal, attested by Chamber of Commerce and Ministry of Foreign Affairs.",
  },
  {
    title: "Power of Attorney",
    description:
      "Legal authorization for IndiGo Manpower Promoters to select and deploy workers. Signed, sealed, attested by Chamber of Commerce and Ministry of Foreign Affairs.",
  },
  {
    title: "Inter-Party Agreement",
    description: "Formal agreement between employer and IndiGo Manpower Promoters.",
  },
  {
    title: "Employment Agreement",
    description:
      "Full terms of manpower supply. Signed by both parties. Attested by Pakistan Embassy.",
  },
  {
    title: "Guarantee Letter",
    description:
      "Employer guarantees worker employment only in designated country. Attested by Embassy of Pakistan.",
  },
];

export const documentImportantNote =
  "All documents must be endorsed by Ministry of Foreign Affairs and Chamber of Commerce, and attested by the Pakistan Embassy in the country of employment.";

export const stats: Stat[] = [
  { value: 5176, suffix: "", label: "Government license" },
  { value: 5, suffix: "", label: "GCC destinations" },
  { value: 9, suffix: "", label: "Recruitment stages" },
  { value: 24, suffix: "/7", label: "Employer support" },
];

export const services: Service[] = [
  {
    title: "Overseas Recruitment",
    description:
      "Complete sourcing, screening, shortlisting, and deployment support for GCC employers.",
    icon: Globe2,
  },
  {
    title: "Document Processing",
    description:
      "Demand letters, power of attorney, agreements, attestation, and protector coordination.",
    icon: FileCheck2,
  },
  {
    title: "Medical & Verification",
    description:
      "Medical examination coordination, document verification, tests, interviews, and fingerprint scanning.",
    icon: ClipboardCheck,
  },
  {
    title: "Visa & Travel",
    description:
      "Visa endorsement process, reservations, ticketing, and candidate travel readiness.",
    icon: Plane,
  },
];

export const categoryIcons = {
  "Hotel/Restaurant": Hotel,
  "Medical & Healthcare": HeartPulse,
  "Building/Construction": Building2,
  Engineering: Wrench,
  "Office/Personal Management": BriefcaseBusiness,
  Agriculture: Tractor,
  "Security Guard": ShieldCheck,
  Supermarket: Store,
};

export const testimonials = [
  {
    quote:
      "IndiGo Manpower Promoters brings structure and discipline to overseas hiring, from initial demand to final deployment.",
    name: "Employer Partner",
    role: "GCC Recruitment Desk",
  },
  {
    quote:
      "The team coordinates documentation, interviews, and travel with the seriousness expected from a licensed agency.",
    name: "Operations Lead",
    role: "Manpower Planning",
  },
  {
    quote:
      "Their sector coverage makes it easier to source the right Pakistani talent for technical and service roles.",
    name: "Hiring Manager",
    role: "Hospitality Group",
  },
];

export const trustMarkers = [
  { label: "Licensed Agency", icon: BadgeCheck },
  { label: "Gujranwala Office", icon: Landmark },
  { label: "Employer Focused", icon: UsersRound },
];
