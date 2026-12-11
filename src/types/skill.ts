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
export type Subtopic = {
  id: string;
  skillId: string;
  name: string;
  completed: boolean;
  position: number;
};
