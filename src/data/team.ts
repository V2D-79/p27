export type TeamCategory =
  | "leadership"
  | "events-head"
  | "events-cohead";

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  category: TeamCategory;
}

export const TEAM_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "leadership", label: "Team Pioneer" },
  { id: "core-committee", label: "Central Core Committee" },
] as const;

// Helper function to create placeholder members
const createMember = (id: string, category: TeamCategory): TeamMember => ({
  id,
  name: "[Name]",
  designation: "[Designation]",
  department: "[Department]",
  category,
});

// PIONEER 2027 Team Structure (Placeholders)
export const TEAM: TeamMember[] = [
  // Team Pioneer (Leadership) - 7 members
  ...Array.from({ length: 7 }, (_, i) => 
    createMember(`leader-${i + 1}`, "leadership")
  ),

  // Events Head - 9 members
  ...Array.from({ length: 9 }, (_, i) => 
    createMember(`head-${i + 1}`, "events-head")
  ),

  // Events Co-Head - 8 members
  ...Array.from({ length: 8 }, (_, i) => 
    createMember(`cohead-${i + 1}`, "events-cohead")
  ),
];
