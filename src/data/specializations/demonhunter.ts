import type { Specialization } from '../professions';

export const demonhunterSpecializations: Specialization[] = [
  {
    id: 'devourer',
    name: '吞噬者',
    icon: '👹',
    image: 'classes-demon-hunter-devourer.jpg',
    role: 'melee',
    stats: { crit: 32, haste: 26, versatility: 20, mastery: 22 },
    talents: [
      { id: 'dh1', name: '恶魔之咬', icon: '🦷', description: '快速攻击敌人' },
      { id: 'dh2', name: '混乱打击', icon: '🌑', description: '造成混乱伤害' },
      { id: 'dh3', name: '眼棱', icon: '👁️', description: '发射激光造成伤害' },
    ],
    bisEquipment: [],
  },
  {
    id: 'havoc',
    name: '浩劫',
    icon: '🔥',
    image: 'classes-demon-hunter-havoc.jpg',
    role: 'melee',
    stats: { crit: 35, haste: 24, versatility: 21, mastery: 20 },
    talents: [
      { id: 'dhh1', name: '刃舞', icon: '🌀', description: '旋转双刃攻击周围敌人' },
      { id: 'dhh2', name: '冲锋', icon: '💨', description: '快速冲向敌人' },
      { id: 'dhh3', name: '混乱新星', icon: '💥', description: '释放混乱能量' },
    ],
    bisEquipment: [],
  },
  {
    id: 'vengeance',
    name: '复仇',
    icon: '🛡️',
    image: 'classes-demon-hunter-vengeance.jpg',
    role: 'tank',
    stats: { crit: 18, haste: 22, versatility: 32, mastery: 28 },
    talents: [
      { id: 'dhv1', name: '格挡', icon: '🛡️', description: '格挡即将到来的攻击' },
      { id: 'dhv2', name: '烈焰冲撞', icon: '🔥', description: '冲向敌人并嘲讽' },
      { id: 'dhv3', name: '灵魂屏障', icon: '💫', description: '获得护盾吸收伤害' },
    ],
    bisEquipment: [],
  },
];
