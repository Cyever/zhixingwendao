<template>
  <div class="container">
    <div class="content">
      <header class="top-bar">
        <router-link class="back-btn" to="/home">
          <div class="back-btn"></div>
        </router-link>
        <div class="search-btn"></div>
      </header>

      <!-- 导航跳转栏 -->
      <div class="type-switch">
        <router-link
          v-for="item in navList"
          :key="item.key"
          :to="item.path"
          class="switch-btn"
          :class="{ active: $route.path === item.path }"
        >
          {{ item.label }}
        </router-link>
      </div>

      <!-- 统计和筛选 -->
      <div class="stats-bar">
        <div class="stats-left">
          <div class="bar"></div>
          <span class="count">{{ filteredList.length }}题</span>
        </div>
        <div class="stats-right">
          <CustomSelect v-model="filterTag" :options="optionsList" />
        </div>
      </div>

      <!-- 题目列表 -->
      <div class="question-list">
        <div v-for="item in filteredList" :key="item.id" class="question-item">
          {{ item.title }}
        </div>
        <div v-if="filteredList.length === 0" class="empty-hint">暂无题目</div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue';
import CustomSelect from './CustomSelect.vue';

const navList = [
  { key: 'learned', label: '已学', path: '/learned-book' },
  { key: 'wrong', label: '错题', path: '/wrong-book' },
  { key: 'star', label: '收藏', path: '/favorite' }
];

const optionsList = ['全部', '习近平思想', '马克思主义', '精选'];

const learnedList = ref([
  { id: 1, title: '中国共产党现代社会12235hefgefwurgq3iafufuyfjgyfy...', tag: '习近平思想' },
  { id: 2, title: '马克思主义基本原理...', tag: '马克思主义' },
  { id: 3, title: '新时代中国特色社会主义...', tag: '习近平思想' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 5, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 6, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 7, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 8, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 9, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 10, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 11, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 12, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
]);

const filterTag = ref('全部');

const filteredList = computed(() => {
  if (filterTag.value === '全部') return learnedList.value;
  return learnedList.value.filter(item => item.tag === filterTag.value);
});
</script>
<style scoped>
.container {
  position: fixed;
  inset: 0;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
}

.content {
  width: 100vw;
  height: 100vh;
  max-width: 100vw;
  max-height: 100vh;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  pointer-events: auto;
  box-shadow: none;
}

@media (min-width: 1200px) {
  .content {
    width: 420px;
    max-width: 420px;
    height: 99vh;
    max-height: 99vh;
    border-radius: 22px;
    box-shadow: 0 0 16px 2px rgba(0, 0, 0, 0.08);
  }
}

.top-bar {
  display: grid;
  grid-template-columns: 8fr 1fr;
  align-items: center;
  justify-content: center;
  margin-top: 7%;
  margin-bottom: 0;
  height: 4%;
  padding: 0 3%;
}

.back-btn {
  background-image: url('../assets/back.png');
  height: 100%;
  width: 100%;
  background-size: contain;
  background-repeat: no-repeat;
}

.search-btn {
  background-image: url('../assets/search.png');
  height: 100%;
  width: 100%;
  background-size: contain;
  background-repeat: no-repeat;
}

/* 导航栏 */
.type-switch {
  display: flex;
  background: #eee;
  border-radius: 12px;
  margin: 5% 3% 12px 3%;
  padding: 1.2%;
  box-shadow: 0 1px 3px #f4f4f4 inset;
  gap: 0;
  overflow: hidden;
  height: 5%;
  text-align: center;
}

.switch-btn {
  flex: 1;
  text-align: center;
  font-size: 110%;
  font-weight: 600;
  color: #333;
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.15s, color 0.12s;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}

.switch-btn.active {
  background: #fff;
  color: #111;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.01), 0 1.5px 0.5px #e2e2e2;
  font-weight: 700;
}

/* 统计和筛选 */
.stats-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 2% 3% 0 3%;
  height: 6%;
}

.stats-left {
  display: flex;
  align-items: center;
  width: 50%;
  height: 100%;
  gap: 8%;
}

.bar {
  width: 5%;
  max-width: 13px;
  height: 65%;
  border-radius: 6px;
  background: #bdbdbd;
}

.count {
  font-size: 140%;
  font-weight: 700;
  color: #222;
  letter-spacing: 120%;
}

.stats-right {
  display: flex;
  align-items: center;
  min-width: 10%;
  gap: 0;
  height: 100%;
}

/* 题目列表 */
.question-list {
  margin: 2% 3% 0 3%;
  overflow-y: scroll;
}

.question-item {
  font-size: 110%;
  font-weight: 600;
  padding: 5% 0 0.5% 0;
  border-bottom: 1.5px solid #eaeaea;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}

.empty-hint {
  color: #bbb;
  text-align: center;
  margin: 24px 0 0 0;
  font-size: 120%;
}
</style>
