export enum UserRole {
  ATHLETE = "athlete",
  VOLUNTEER = "volunteer",
  DONOR = "donor",
  SPONSOR = "sponsor",
  ADMIN = "admin"
}

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  createdAt: any;
}

export interface AthleteProfile {
  id: string;
  userId: string;
  fullName: string;
  position: string;
  sport: string;
  origin: string;
  startAge: number;
  bestRank?: string;
  motivationalPhrase?: string;
  height?: string;
  weight?: string;
  birthDate: string;
  achievements: string[];
  aspirations: string;
  videoUrls: string[];
  scholarshipInterest: boolean;
  proDebutGoal: boolean;
  highlights: string;
  status: "active" | "draft" | "retired";
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  authorId: string;
  imageUrl?: string;
  category: "news" | "event" | "training";
  publishedAt: any;
}

export interface Sponsor {
  id: string;
  name: string;
  logoUrl?: string;
  website?: string;
  tier: "platinum" | "gold" | "silver" | "bronze";
}
