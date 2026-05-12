import type { Specialization } from '../professions';

export const evokerSpecializations: Specialization[] = [
  {
    id: 'augmentation',
    name: '增幅',
    icon: '✨',
    image: 'classes-evoker-augmentation.jpg',
    role: 'ranged',
    stats: { crit: 26, haste: 28, versatility: 24, mastery: 22 },
    talents: [
      { id: 'evo1', name: '翡翠 Blossom', icon: '💚', description: '翡翠能量攻击' },
      { id: 'evo2', name: '青铜祝福', icon: '⏳', description: '加速友方' },
      { id: 'evo3', name: '时光顺流', icon: '💫', description: '时间魔法' },
    ],
    bisEquipment: [],
  },
  {
    id: 'devastation',
    name: '毁灭',
    icon: '🔥',
    image: 'classes-evoker-devastation.jpg',
    role: 'ranged',
    stats: { crit: 30, haste: 26, versatility: 22, mastery: 22 },
    talents: [
      { id: 'evd1', name: '炎息', icon: '🔥', description: '喷射火焰' },
      { id: 'evd2', name: '龙息', icon: '🌋', description: '强力龙息攻击' },
      { id: 'evd3', name: '翡翠弹幕', icon: '💎', description: '发射翡翠碎片' },
    ],
    bisEquipment: [],
  },
];
