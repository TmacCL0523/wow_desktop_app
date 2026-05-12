import type { Specialization } from '../professions';

export const hunterSpecializations: Specialization[] = [
  {
    id: 'beast_mastery',
    name: '兽王',
    icon: '🐺',
    image: 'classes-hunter-beast-mastery.jpg',
    role: 'ranged',
    stats: { crit: 22, haste: 28, versatility: 20, mastery: 30 },
    talents: [
      { id: 'hbm1', name: '召唤宠物', icon: '🐺', description: '召唤野兽伙伴' },
      { id: 'hbm2', name: '野兽攻击', icon: '🐾', description: '命令宠物攻击' },
      { id: 'hbm3', name: '野性呼唤', icon: '🦁', description: '增强宠物' },
    ],
    bisEquipment: [],
  },
  {
    id: 'marksmanship',
    name: '射击',
    icon: '🎯',
    image: 'classes-hunter-marksmanship.jpg',
    role: 'ranged',
    stats: { crit: 32, haste: 24, versatility: 22, mastery: 22 },
    talents: [
      { id: 'hms1', name: '瞄准射击', icon: '🎯', description: '精准射击' },
      { id: 'hms2', name: '多重射击', icon: '💥', description: '攻击多个目标' },
      { id: 'hms3', name: '狙击射击', icon: '🔫', description: '超远程射击' },
    ],
    bisEquipment: [],
  },
  {
    id: 'survival',
    name: '生存',
    icon: '🌿',
    image: 'classes-hunter-survival.jpg',
    role: 'melee',
    stats: { crit: 28, haste: 26, versatility: 24, mastery: 22 },
    talents: [
      { id: 'hs1', name: '猛禽一击', icon: '🦅', description: '近战攻击' },
      { id: 'hs2', name: '陷阱', icon: '🕳️', description: '放置陷阱' },
      { id: 'hs3', name: '野兽之怒', icon: '🐺', description: '变身攻击' },
    ],
    bisEquipment: [],
  },
];
