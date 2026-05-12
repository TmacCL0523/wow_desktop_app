import type { Specialization } from '../professions';

export const mageSpecializations: Specialization[] = [
  {
    id: 'arcane',
    name: '奥术',
    icon: '💎',
    image: 'classes-mage-arcane.jpg',
    role: 'ranged',
    stats: { crit: 26, haste: 28, versatility: 24, mastery: 22 },
    talents: [
      { id: 'mag1', name: '奥术飞弹', icon: '💎', description: '发射奥术能量' },
      { id: 'mag2', name: '奥术冲击', icon: '⚡', description: '强力奥术攻击' },
      { id: 'mag3', name: '时间扭曲', icon: '⏰', description: '加速团队' },
    ],
    bisEquipment: [],
  },
  {
    id: 'fire',
    name: '火焰',
    icon: '🔥',
    image: 'classes-mage-fire.jpg',
    role: 'ranged',
    stats: { crit: 34, haste: 24, versatility: 20, mastery: 22 },
    talents: [
      { id: 'maf1', name: '火球术', icon: '🔥', description: '发射火球' },
      { id: 'maf2', name: '烈焰风暴', icon: '🌪️', description: '召唤火焰风暴' },
      { id: 'maf3', name: '炎爆术', icon: '💥', description: '爆炸伤害' },
    ],
    bisEquipment: [],
  },
  {
    id: 'frost',
    name: '冰霜',
    icon: '❄️',
    image: 'classes-mage-frost.jpg',
    role: 'ranged',
    stats: { crit: 28, haste: 30, versatility: 20, mastery: 22 },
    talents: [
      { id: 'maf1', name: '寒冰箭', icon: '❄️', description: '发射寒冰' },
      { id: 'maf2', name: '暴风雪', icon: '🌨️', description: '召唤暴风雪' },
      { id: 'maf3', name: '冰锥术', icon: '💨', description: '锥形冰霜攻击' },
    ],
    bisEquipment: [],
  },
];
