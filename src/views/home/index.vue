<template>
  <div class="wow-profession-app">
    <!-- 左侧职业列表 -->
    <div class="left-panel">
      <div class="panel-header">
        <h2>⚔️ 职业列表</h2>
      </div>
      <div class="profession-list">
        <div
          v-for="profession in professions"
          :key="profession.id"
          class="profession-item"
          :class="{ active: selectedProfession?.id === profession.id }"
          :style="{ '--profession-color': profession.color }"
          @click="selectProfession(profession)"
        >
          <span class="profession-icon">{{ profession.icon }}</span>
          <span class="profession-name">{{ profession.name }}</span>
        </div>
      </div>
    </div>

    <!-- 右侧职业详情 -->
    <div class="right-panel">
      <div v-if="selectedSpecialization" class="detail-content">
        <!-- 固定的专精切换栏 -->
        <div class="spec-switcher" :style="{ '--profession-color': selectedProfession?.color || '#8b5cf6' }">
          <div class="spec-switcher-title">切换专精</div>
          <div class="spec-buttons">
            <button
              v-for="spec in selectedProfession?.specializations"
              :key="spec.id"
              class="spec-btn"
              :class="{ active: selectedSpecialization?.id === spec.id }"
              @click="selectSpecialization(spec)"
            >
              <span class="spec-icon">{{ spec.icon }}</span>
              <span class="spec-name">{{ spec.name }}</span>
            </button>
          </div>
        </div>

        <!-- 可滚动的详情区域 -->
        <div class="detail-scrollable">
          <!-- 职业图片区域 -->
          <div class="character-header" :style="{ '--profession-color': selectedProfession?.color || '#8b5cf6' }">
            <div class="character-avatar">
              <span class="avatar-icon">{{ selectedProfession?.icon }}</span>
            </div>
            <div class="character-info">
              <h1>{{ selectedProfession?.name }}</h1>
              <h2>{{ selectedSpecialization.name }}</h2>
              <div class="character-tags">
                <span class="tag role-tag">{{ getRoleText(selectedSpecialization.role) }}</span>
                <span class="tag spec-tag">{{ selectedSpecialization.icon }} 专精</span>
              </div>
            </div>
          </div>

          <!-- 属性区域 -->
          <section class="stats-section">
            <h3 class="section-title">
              <span class="section-icon">📊</span>
              属性
            </h3>
            <div class="stats-grid">
              <div
                v-for="stat in sortedStats"
                :key="stat.key"
                class="stat-card"
                :class="{ top: stat.isTop }"
              >
                <div class="stat-header">
                  <span class="stat-icon">{{ getStatIcon(stat.key) }}</span>
                  <span class="stat-name">{{ getStatName(stat.key) }}</span>
                </div>
                <div class="stat-value">{{ stat.value }}</div>
                <div class="stat-bar">
                  <div class="stat-bar-fill" :style="{ width: `${(stat.value / maxStatValue) * 100}%` }"></div>
                </div>
              </div>
            </div>
          </section>

          <!-- 天赋区域 -->
          <section class="talents-section">
            <h3 class="section-title">
              <span class="section-icon">✨</span>
              天赋
            </h3>
            <div class="talents-list">
              <div
                v-for="talent in selectedSpecialization.talents"
                :key="talent.id"
                class="talent-card"
              >
                <div class="talent-header" @click="copyTalentName(talent.name)">
                  <span class="talent-icon">{{ talent.icon }}</span>
                  <span class="talent-name">{{ talent.name }}</span>
                  <span class="copy-indicator" :class="{ copied: copiedTalent === talent.name }">
                    {{ copiedTalent === talent.name ? '✓' : '📋' }}
                  </span>
                </div>
                <div class="talent-image-wrapper" @click="openTalentModal(talent)">
                  <div class="talent-image" :style="{ '--profession-color': selectedProfession?.color }">
                    {{ talent.icon }}
                  </div>
                  <span class="talent-image-label">点击放大</span>
                </div>
              </div>
            </div>
          </section>

          <!-- BIS装备区域 -->
          <section class="equipment-section">
            <h3 class="section-title">
              <span class="section-icon">🛡️</span>
              BIS装备
            </h3>
            <div class="equipment-panel">
              <div class="equipment-columns">
                <!-- 左侧装备栏 -->
                <div class="equipment-column">
                  <div
                    v-for="slot in leftSlots"
                    :key="slot"
                    class="equipment-slot"
                  >
                    <span class="slot-label">{{ slotLabels[slot] }}</span>
                    <div
                      class="slot-item"
                      :class="getItemQualityClass(getEquipmentBySlot(slot))"
                      @click="showEquipmentTooltip($event, getEquipmentBySlot(slot))"
                      @mouseleave="hideEquipmentTooltip"
                    >
                      <span v-if="getEquipmentBySlot(slot)">{{ getEquipmentBySlot(slot)?.icon }}</span>
                      <span v-else class="empty-slot">-</span>
                    </div>
                  </div>
                </div>
                <!-- 右侧装备栏 -->
                <div class="equipment-column">
                  <div
                    v-for="slot in rightSlots"
                    :key="slot"
                    class="equipment-slot"
                  >
                    <span class="slot-label">{{ slotLabels[slot] }}</span>
                    <div
                      class="slot-item"
                      :class="getItemQualityClass(getEquipmentBySlot(slot))"
                      @click="showEquipmentTooltip($event, getEquipmentBySlot(slot))"
                      @mouseleave="hideEquipmentTooltip"
                    >
                      <span v-if="getEquipmentBySlot(slot)">{{ getEquipmentBySlot(slot)?.icon }}</span>
                      <span v-else class="empty-slot">-</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <!-- 默认界面 -->
      <div v-else class="default-view">
        <div class="default-icon">⚔️</div>
        <h2>选择一个职业</h2>
        <p>从左侧选择一个职业来查看详细信息</p>
      </div>
    </div>

    <!-- 天赋放大弹窗 -->
    <Teleport to="body">
      <div v-if="showTalentModal" class="modal-overlay" @click="closeTalentModal">
        <div class="talent-modal" @click.stop>
          <button class="modal-close" @click="closeTalentModal">×</button>
          <div class="talent-modal-content" :style="{ '--profession-color': selectedProfession?.color }">
            <div class="talent-modal-icon">{{ currentTalent?.icon }}</div>
            <h3>{{ currentTalent?.name }}</h3>
            <p>{{ currentTalent?.description }}</p>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- 装备提示 -->
    <Teleport to="body">
      <div v-if="hoveredEquipment" class="equipment-tooltip" :style="tooltipStyle">
        <div class="tooltip-name" :class="hoveredEquipment.quality">
          {{ hoveredEquipment.name }}
        </div>
        <div class="tooltip-slot">{{ slotLabels[hoveredEquipment.slot] }}</div>
        <div class="tooltip-ilvl">物品等级: {{ hoveredEquipment.itemLevel }}</div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { professions } from '@/data/professions';
import type { Profession, Specialization } from '@/data/professions';

const selectedProfession = ref<Profession | null>(null);
const selectedSpecialization = ref<Specialization | null>(null);
const copiedTalent = ref<string | null>(null);
const showTalentModal = ref(false);
const currentTalent = ref<{ id: string; name: string; icon: string; description: string } | null>(null);
const hoveredEquipment = ref<{ id: string; name: string; slot: string; itemLevel: number; icon: string; quality: string } | null>(null);
const tooltipStyle = ref({});

const leftSlots = ['head', 'neck', 'shoulder', 'back', 'chest', 'tabard', 'shirt', 'wrist', 'mainHand'];
const rightSlots = ['hands', 'waist', 'legs', 'feet', 'ring1', 'ring2', 'trinket1', 'trinket2', 'offHand'];

const slotLabels: Record<string, string> = {
  head: '头',
  neck: '项链',
  shoulder: '肩膀',
  back: '披风',
  chest: '胸甲',
  tabard: '战袍',
  shirt: '衬衣',
  wrist: '护腕',
  mainHand: '主手',
  hands: '手',
  waist: '腰带',
  legs: '腿甲',
  feet: '脚',
  ring1: '戒指1',
  ring2: '戒指2',
  trinket1: '饰品1',
  trinket2: '饰品2',
  offHand: '副手',
};

const selectedSpec = computed(() => selectedSpecialization.value);

const sortedStats = computed(() => {
  if (!selectedSpec.value) return [];
  const stats = selectedSpec.value.stats;
  const entries = [
    { key: 'crit', value: stats.crit, label: '暴击' },
    { key: 'haste', value: stats.haste, label: '急速' },
    { key: 'mastery', value: stats.mastery, label: '精通' },
    { key: 'versatility', value: stats.versatility, label: '全能' },
  ];
  entries.sort((a, b) => b.value - a.value);
  return entries.map((stat, index) => ({
    ...stat,
    isTop: index === 0,
  }));
});

const maxStatValue = computed(() => {
  if (!selectedSpec.value) return 0;
  const values = Object.values(selectedSpec.value.stats);
  return Math.max(...values);
});

const selectProfession = (profession: Profession) => {
  selectedProfession.value = profession;
  if (profession.specializations.length > 0) {
    selectedSpecialization.value = profession.specializations[0];
  }
};

const selectSpecialization = (specialization: Specialization) => {
  selectedSpecialization.value = specialization;
};

const getRoleText = (role: string) => {
  const roles: Record<string, string> = {
    tank: '坦克',
    healer: '治疗',
    melee: '近战DPS',
    ranged: '远程DPS',
  };
  return roles[role] || role;
};

const getStatName = (stat: string) => {
  const names: Record<string, string> = {
    crit: '暴击',
    haste: '急速',
    mastery: '精通',
    versatility: '全能',
  };
  return names[stat] || stat;
};

const getStatIcon = (stat: string) => {
  const icons: Record<string, string> = {
    crit: '💥',
    haste: '⚡',
    mastery: '🔮',
    versatility: '⭐',
  };
  return icons[stat] || '📊';
};

const copyTalentName = async (name: string) => {
  try {
    await navigator.clipboard.writeText(name);
    copiedTalent.value = name;
    setTimeout(() => {
      copiedTalent.value = null;
    }, 2000);
  } catch (err) {
    console.error('复制失败:', err);
  }
};

const openTalentModal = (talent: { id: string; name: string; icon: string; description: string }) => {
  currentTalent.value = talent;
  showTalentModal.value = true;
};

const closeTalentModal = () => {
  showTalentModal.value = false;
  currentTalent.value = null;
};

const getEquipmentBySlot = (slot: string) => {
  return selectedSpecialization.value?.bisEquipment.find(e => e.slot === slot) || null;
};

const getItemQualityClass = (item: any) => {
  if (!item) return 'empty';
  return item.quality;
};

const showEquipmentTooltip = (event: MouseEvent, equipment: any) => {
  if (!equipment) return;
  const target = event.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  
  tooltipStyle.value = {
    left: `${rect.left + rect.width / 2 - 100}px`,
    top: `${rect.bottom + 8}px`,
  };
  hoveredEquipment.value = equipment;
};

const hideEquipmentTooltip = () => {
  hoveredEquipment.value = null;
};
</script>

<style scoped>
.wow-profession-app {
  display: flex;
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: #f3f4f6;
}

/* 左侧面板 */
.left-panel {
  width: 220px;
  background: #ffffff;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
}

.panel-header {
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.panel-header h2 {
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  margin: 0;
}

.profession-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}

.profession-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: 4px;
}

.profession-item:hover {
  background: rgba(139, 92, 246, 0.06);
}

.profession-item.active {
  background: rgba(139, 92, 246, 0.12);
  border-left: 3px solid var(--profession-color);
}

.profession-icon {
  font-size: 20px;
}

.profession-name {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.profession-item.active .profession-name {
  color: var(--profession-color);
}

/* 右侧面板 */
.right-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.detail-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* 专精切换栏 - 固定顶部 */
.spec-switcher {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  padding: 12px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.spec-switcher-title {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 8px;
}

.spec-buttons {
  display: flex;
  gap: 10px;
}

.spec-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  background: #ffffff;
  cursor: pointer;
  transition: all 0.2s ease;
}

.spec-btn:hover {
  border-color: var(--profession-color);
  background: rgba(139, 92, 246, 0.04);
}

.spec-btn.active {
  border-color: var(--profession-color);
  background: rgba(139, 92, 246, 0.1);
}

.spec-icon {
  font-size: 16px;
}

.spec-name {
  font-size: 13px;
  font-weight: 500;
  color: #374151;
}

.spec-btn.active .spec-name {
  color: var(--profession-color);
}

/* 可滚动详情区域 */
.detail-scrollable {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

/* 默认界面 */
.default-view {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px;
}

.default-icon {
  font-size: 80px;
  margin-bottom: 24px;
  opacity: 0.3;
}

.default-view h2 {
  font-size: 24px;
  color: #8b5cf6;
  margin-bottom: 12px;
}

.default-view p {
  font-size: 14px;
  color: #64748b;
  max-width: 400px;
}

/* 角色头部 */
.character-header {
  display: flex;
  align-items: flex-start;
  padding: 20px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  margin-bottom: 24px;
}

.character-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--profession-color) 0%, #e0e7ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
  flex-shrink: 0;
}

.avatar-icon {
  font-size: 36px;
}

.character-info {
  flex: 1;
}

.character-info h1 {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 4px 0;
}

.character-info h2 {
  font-size: 18px;
  font-weight: 600;
  color: var(--profession-color);
  margin: 0 0 10px 0;
}

.character-tags {
  display: flex;
  gap: 8px;
}

.tag {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.role-tag {
  background: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
}

.spec-tag {
  background: rgba(139, 92, 246, 0.1);
  color: #8b5cf6;
}

/* 属性区域 */
.stats-section {
  margin-bottom: 24px;
}

.section-title {
  display: flex;
  align-items: center;
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
}

.section-icon {
  margin-right: 8px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.stat-card {
  background: #ffffff;
  border-radius: 10px;
  padding: 16px;
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
}

.stat-card.top {
  border-color: var(--profession-color);
  background: rgba(139, 92, 246, 0.04);
}

.stat-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}

.stat-icon {
  font-size: 14px;
}

.stat-name {
  font-size: 12px;
  color: #64748b;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 6px;
}

.stat-bar {
  height: 3px;
  background: #e5e7eb;
  border-radius: 2px;
  overflow: hidden;
}

.stat-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--profession-color) 0%, #a78bfa 100%);
  border-radius: 2px;
  transition: width 0.3s ease;
}

/* 天赋区域 */
.talents-section {
  margin-bottom: 24px;
}

.talents-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.talent-card {
  background: #ffffff;
  border-radius: 10px;
  padding: 16px;
  border: 1px solid #e5e7eb;
}

.talent-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  cursor: pointer;
}

.talent-header:hover {
  opacity: 0.8;
}

.talent-icon {
  font-size: 24px;
}

.talent-name {
  flex: 1;
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
}

.copy-indicator {
  font-size: 14px;
  color: #9ca3af;
  transition: all 0.2s ease;
}

.copy-indicator.copied {
  color: #22c55e;
}

.talent-image-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding: 16px;
  background: #f9fafb;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.talent-image-wrapper:hover {
  background: rgba(139, 92, 246, 0.06);
}

.talent-image {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--profession-color) 0%, #e0e7ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  margin-bottom: 8px;
}

.talent-image-label {
  font-size: 12px;
  color: #6b7280;
}

/* 装备区域 */
.equipment-section {
  margin-bottom: 24px;
}

.equipment-panel {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
}

.equipment-columns {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.equipment-column {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.equipment-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.slot-label {
  font-size: 10px;
  color: #6b7280;
  text-align: center;
}

.slot-item {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 24px;
}

.slot-item.empty {
  background: #f3f4f6;
  border: 1px dashed #d1d5db;
}

.slot-item.epic {
  background: linear-gradient(135deg, #8b5cf6 0%, #5b21b6 100%);
  border: 2px solid #a78bfa;
}

.slot-item.legendary {
  background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%);
  border: 2px solid #fcd34d;
}

.slot-item.rare {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border: 2px solid #60a5fa;
}

.slot-item.common {
  background: linear-gradient(135deg, #9ca3af 0%, #6b7280 100%);
  border: 2px solid #d1d5db;
}

.empty-slot {
  font-size: 12px;
  color: #9ca3af;
}

/* 天赋弹窗 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
}

.talent-modal {
  background: #ffffff;
  border-radius: 16px;
  padding: 32px;
  max-width: 400px;
  text-align: center;
  position: relative;
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: #f3f4f6;
  color: #6b7280;
  font-size: 20px;
  cursor: pointer;
}

.modal-close:hover {
  background: #e5e7eb;
}

.talent-modal-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.talent-modal-icon {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--profession-color) 0%, #e0e7ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 64px;
  margin-bottom: 16px;
}

.talent-modal-content h3 {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
}

.talent-modal-content p {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

/* 装备提示 */
.equipment-tooltip {
  position: fixed;
  background: #1f2937;
  border-radius: 8px;
  padding: 12px 16px;
  z-index: 1000;
  min-width: 200px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.tooltip-name {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
}

.tooltip-name.epic {
  color: #a78bfa;
}

.tooltip-name.legendary {
  color: #fcd34d;
}

.tooltip-name.rare {
  color: #60a5fa;
}

.tooltip-name.common {
  color: #d1d5db;
}

.tooltip-slot,
.tooltip-ilvl {
  font-size: 12px;
  color: #9ca3af;
}
</style>
