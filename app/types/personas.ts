export interface MockPersona {
  id: string;
  name: string;
  email: string;
  role: "admin" | "student" | "instructor";
  githubUsername: string;
  avatarUrl: string;
  title: string;
  description: string;
  schoolId?: string;
  cohortId?: string;
  studentProfile?: {
    firstName: string;
    lastName: string;
    photoUrl: string;
  };
}

export const MOCK_ADMIN_PERSONA: MockPersona = {
  id: "usr-admin-aptitek",
  name: "Aptitek (Administrator)",
  email: "admin@aptispace.edu",
  role: "admin",
  githubUsername: "aptitek",
  avatarUrl: "https://avatars.githubusercontent.com/aptitek",
  title: "Administrator",
  description: "Full platform access & edge configuration",
};

export const MOCK_STUDENT_PERSONA: MockPersona = {
  id: "usr-student-elena",
  name: "Elena Rostova",
  email: "elena.rostova@aptispace.edu",
  role: "student",
  githubUsername: "elena-rostova",
  avatarUrl:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
  title: "Cadet Student",
  description: "Edge Architect Track • AptiSpace Academy",
  schoolId: "sch-aptispace",
  cohortId: "coh-masters",
  studentProfile: {
    firstName: "Elena",
    lastName: "ROSTOVA",
    photoUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
  },
};

export const MOCK_PERSONAS: MockPersona[] = [
  MOCK_ADMIN_PERSONA,
  MOCK_STUDENT_PERSONA,
];
