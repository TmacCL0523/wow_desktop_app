export interface Stats {
  crit: number;
  haste: number;
  versatility: number;
  mastery: number;
}

export interface Talent {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Equipment {
  id: string;
  name: string;
  slot: string;
  itemLevel: number;
  icon: string;
}

export interface Specialization {
  id: string;
  name: string;
  icon: string;
  role: 'tank' | 'healer' | 'melee' | 'ranged';
  stats: Stats;
  talents: Talent[];
  bisEquipment: Equipment[];
}

export interface Profession {
  id: string;
  name: string;
  icon: string;
  color: string;
  specializations: Specialization[];
}
