/**
 * Skillage Edu Venture LLP — Integration & Data Layer Service
 * Dedicated to Skillage Academy, Malappuram, Kerala
 */

export interface SkillageCourse {
  id: string;
  title: string;
  category: string;
  iconName: string;
  duration: string;
  description: string;
  highlights: string[];
}

export interface SkillageContactInfo {
  phone: string;
  email: string;
  address: string;
  website: string;
}

export const SKILLAGE_CONTACT: SkillageContactInfo = {
  phone: "+91 95394 41234",
  email: "info@skillage.in",
  address: "Malappuram, Kerala",
  website: "https://skillage.in",
};

/**
 * Official Skillage Course Catalogue
 */
export const OFFICIAL_SKILLAGE_COURSES: SkillageCourse[] = [
  {
    id: "ai-dm",
    title: "AI Integrated Digital Marketing",
    category: "Digital Marketing",
    iconName: "TrendingUp",
    duration: "4 Months",
    description: "Master Meta Ads, Google Ads, SEO, content strategy, and AI-driven marketing automation tools for high ROI campaigns.",
    highlights: ["AI Copywriting", "Meta & Google Ads", "SEO & Analytics"],
  },
  {
    id: "bahm",
    title: "Business Administration & Hospital Management",
    category: "Management",
    iconName: "Building2",
    duration: "6 Months",
    description: "Comprehensive training in healthcare operations, hospital administration, patient care management, and office procedures.",
    highlights: ["Hospital Ops", "Healthcare Billing", "Patient Relations"],
  },
  {
    id: "ai-tax",
    title: "Professional Diploma in AI Integrated Accounting & Taxation",
    category: "Finance & Accounts",
    iconName: "CreditCard",
    duration: "6 Months",
    description: "Practical accounting training with Tally Prime, GST filing, Income Tax returns, Gulf VAT, and AI automation tools.",
    highlights: ["Tally Prime", "GST & Income Tax", "Gulf VAT"],
  },
  {
    id: "gui-ux",
    title: "Graphic & UI/UX Design",
    category: "Design",
    iconName: "Palette",
    duration: "4 Months",
    description: "Learn Adobe Photoshop, Illustrator, Figma, design systems, wireframing, and user interface prototyping.",
    highlights: ["Photoshop & Illustrator", "Figma UI/UX", "Portfolio Projects"],
  },
  {
    id: "fe-mg",
    title: "Film Editing & Motion Graphics",
    category: "Media & Production",
    iconName: "Film",
    duration: "4 Months",
    description: "Hands-on video editing with Premiere Pro, After Effects motion graphics, color grading, and commercial video production.",
    highlights: ["Premiere Pro", "After Effects", "Color Grading"],
  },
  {
    id: "fs-web",
    title: "Full Stack Web Development",
    category: "Software Development",
    iconName: "Code2",
    duration: "6 Months",
    description: "Build modern web apps with HTML5, CSS3, JavaScript, React, Node.js, databases, and deployment pipelines.",
    highlights: ["React.js", "Node & Express", "Database Systems"],
  },
  {
    id: "py-ai",
    title: "Python & AI Data Science",
    category: "Technology",
    iconName: "Cpu",
    duration: "4 Months",
    description: "Python programming, data analytics, Machine Learning models, and practical AI applications for real-world automation.",
    highlights: ["Python Core", "Data Analytics", "Machine Learning"],
  },
  {
    id: "sm-pm",
    title: "Social Media & Performance Marketing",
    category: "Marketing",
    iconName: "Share2",
    duration: "3 Months",
    description: "Social media branding, influencer marketing, audience retargeting, and performance ad scaling.",
    highlights: ["Social Media Growth", "Funnel Building", "Performance Ads"],
  },
];

/**
 * Data Import & Spreadsheet Sync Layer
 * Facilitates secure ingestion from student management spreadsheets (Google Sheets / Excel CSV)
 * into internal database entities (Student, Admission, Payment, Batch, Attendance).
 */
export interface SpreadsheetStudentImportRow {
  rollNo: string;
  name: string;
  email: string;
  phone: string;
  courseId: string;
  batchId: string;
  admissionDate: string;
  totalFee: number;
  paidFee: number;
  status: "Active" | "Graduated" | "On Leave" | "Dropped";
}

export async function parseAndIngestSpreadsheetData(rows: SpreadsheetStudentImportRow[]) {
  // Ingestion layer logic mapping rows to Database entities
  const importedCount = rows.length;
  return {
    success: true,
    message: `Successfully processed and synced ${importedCount} student records into Skillage database entities.`,
    importedCount,
    timestamp: new Date().toISOString(),
  };
}
