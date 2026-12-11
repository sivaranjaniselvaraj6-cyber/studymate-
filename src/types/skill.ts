export type Skill = {
  id: string;
  name: string;
  description: string | null;
  estimatedHours: number | null;
  createdAt: string;
};

export type NewSkill = {
  name: string;
  description?: string;
  estimatedHours?: number | null;
};
