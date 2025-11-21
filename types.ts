export interface CommentData {
  viral: string[];
  curiosity: string[];
  softCTA: string[];
  keyboardFight: string[];
  followUp: string[];
}

export enum Platform {
  Facebook = 'Facebook',
  Instagram = 'Instagram',
  TikTok = 'TikTok',
  LinkedIn = 'LinkedIn',
  YouTube = 'YouTube',
  Reddit = 'Reddit'
}

export const OFFER_EXAMPLES = [
  "Work-from-home job",
  "Resume writing",
  "Truck driver hiring",
  "Warehouse jobs",
  "Nurse recruitment",
  "Online side hustle",
  "Sales rep hiring",
  "Customer support roles"
];