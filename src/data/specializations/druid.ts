import type { Specialization } from '../professions';

export const druidSpecializations: Specialization[] = [
  {
    id: 'balance',
    name: '平衡',
    icon: '🌙',
    image: 'classes-druid-balance.jpg',
    role: 'ranged',
    stats: { crit: 28, haste: 26, versatility: 22, mastery: 24 },
    talents: [
      { id: 'drb1', name: '月火术', icon: '🌙', description: '发射月光攻击敌人' },
      { id: 'drb2', name: '阳炎术', icon: '☀️', description: '发射阳光造成伤害' },
      { id: 'drb3', name: '星辰坠落', icon: '⭐', description: '召唤流星攻击敌人' },
    ],
    bisEquipment: [],
  },
  {
    id: 'feral',
    name: '野性',
    icon: '🐱',
    image: 'classes-druid-feral.jpg',
    role: 'melee',
    stats: { crit: 32, haste: 25, versatility: 21, mastery: 22 },
    talents: [
      { id: 'drf1', name: '撕碎', icon: '🦷', description: '用利爪攻击敌人' },
      { id: 'drf2', name: '凶猛撕咬', icon: '🦁', description: '强力咬击造成伤害' },
      { id: 'drf3', name: '突袭', icon: '🐾', description: '从背后攻击敌人' },
    ],
    bisEquipment: [],
  },
  {
    id: 'guardian',
    name: '守护',
    icon: '🐻',
    image: 'classes-druid-guardian.jpg',
    role: 'tank',
    stats: { crit: 16, haste: 20, versatility: 34, mastery: 30 },
    talents: [
      { id: 'drg1', name: '横扫', icon: '🌀', description: '攻击周围所有敌人' },
      { id: 'drg2', name: '低吼', icon: '🐻', description: '嘲讽敌人' },
      { id: 'drg3', name: '树皮术', icon: '🌳', description: '增加护甲' },
    ],
    bisEquipment: [],
  },
  {
    id: 'restoration',
    name: '恢复',
    icon: '💚',
    image: 'classes-druid-restoration.jpg',
    role: 'healer',
    stats: { crit: 24, haste: 28, versatility: 24, mastery: 24 },
    talents: [
      { id: 'drr1', name: '回春术', icon: '🌿', description: '持续治疗目标' },
      { id: 'drr2', name: '愈合', icon: '💚', description: '立即治疗目标' },
      { id: 'drr3', name: '野性成长', icon: '🌱', description: '群体治疗' },
    ],
    bisEquipment: [],
  },
];
