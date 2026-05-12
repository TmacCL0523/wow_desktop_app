import type { Specialization } from '../professions';

export const shamanSpecializations: Specialization[] = [
  {
    id: 'elemental',
    name: '元素',
    icon: '⚡',
    image: 'classes-shaman-elemental.jpg',
    role: 'ranged',
    stats: { crit: 28, haste: 30, versatility: 20, mastery: 22 },
    talents: [
      { id: 'sha1', name: '闪电箭', icon: '⚡', description: '闪电攻击' },
      { id: 'sha2', name: '熔岩爆裂', icon: '🌋', description: '火焰攻击' },
      { id: 'sha3', name: '元素风暴', icon: '🌪️', description: '元素风暴' },
    ],
    bisEquipment: [],
  },
  {
    id: 'enhancement',
    name: '增强',
    icon: '🔨',
    image: 'classes-shaman-enhancement.jpg',
    role: 'melee',
    stats: { crit: 26, haste: 28, versatility: 24, mastery: 22 },
    talents: [
      { id: 'sha4', name: '风怒打击', icon: '💨', description: '快速攻击' },
      { id: 'sha5', name: '熔岩猛击', icon: '🌋', description: '火焰攻击' },
      { id: 'sha6', name: '元素释放', icon: '⚡', description: '元素力量' },
    ],
    bisEquipment: [],
  },
  {
    id: 'restoration',
    name: '恢复',
    icon: '💧',
    image: 'classes-shaman-restoration.jpg',
    role: 'healer',
    stats: { crit: 24, haste: 26, versatility: 26, mastery: 24 },
    talents: [
      { id: 'sha7', name: '治疗波', icon: '💧', description: '治疗' },
      { id: 'sha8', name: '链链治疗', icon: '🔗', description: '链式治疗' },
      { id: 'sha9', name: '灵魂链接', icon: '🔗', description: '分担伤害' },
    ],
    bisEquipment: [],
  },
];
