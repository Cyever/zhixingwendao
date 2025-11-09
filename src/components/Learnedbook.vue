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
          <CustomSelect v-model="filterTag" :options="optionsList"/>
        </div>
      </div>

      <!-- 题目列表 -->
      <div class="question-list">
        <div
          v-for="item in filteredList"
          :key="item.id"
          class="question-item"
        >
          {{ item.title }}
        </div>
        <div v-if="filteredList.length === 0" class="empty-hint">
          暂无题目
        </div>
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

const optionsList = ['全部', '习近平思想', '马克思主义','精选'];

// 已学题目数据示例
const learnedList = ref([
  { id: 1, title: '中国共产党现代社会12235hefgefwurgq3iafufuyfjgyfy...', tag: '习近平思想' },
  { id: 2, title: '马克思主义基本原理...', tag: '马克思主义' },
  { id: 3, title: '新时代中国特色社会主义...', tag: '习近平思想' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
  { id: 4, title: '中国特色社会主义理论体系...', tag: '马克思主义' },
]);

// 筛选条件
const filterTag = ref('全部');
const filteredList = computed(() => {
  if (filterTag.value === '全部') return learnedList.value;
  return learnedList.value.filter(item => item.tag === filterTag.value);
});
</script>

<style scoped>
.container{
  position: fixed;
  inset: 0;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
}
.content{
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
    box-shadow: 0 0 16px 2px rgba(0,0,0,0.08);
  }}


.top-bar {
  display: grid;
  grid-template-columns: 8fr 1fr;
  /* position: absolute; */
  align-items: center;
  justify-content: center;
  margin-top: 7%;
  height: 4%;
  /* font-size: 20px; */
  margin-bottom: 0;
  padding: 0 3%;
  /* flex-shrink: 0; */
}
.back-btn{
     background-image:url('../assets/back.png') ; 
    height: 100%;
    width: 100%;
    background-size: contain;
    background-repeat: no-repeat;
    }
.search-btn{
    background-image:url('../assets/search.png') ; 
    height: 100%;
    width: 100%;
    background-size: contain;
    background-repeat: no-repeat;
    /* background-position: right; */
}

/* 导航栏 */
.type-switch {
  display: flex;
  background: #eee;
  border-radius: 12px;
  margin: 5% 3% 12px 3%;
  padding: 1.2%;
  /* box-sizing: border-box; */
  /* 使整体有内阴影和背景感 */
  box-shadow: 0 1px 3px #f4f4f4 inset;
  gap: 0;
  overflow: hidden;
  height: 5%;
  /* justify-self: center; */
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
  /* padding: 7px 0 7px 0; */
  cursor: pointer;
  transition: background 0.15s, color 0.12s;
  /* outline: none; */
  /* margin: 0; */
  /* 保证每个tab按钮文字正中 */
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}

.switch-btn.active {
  background: #fff;
  color: #111;
  border-radius: 6px;
  /* 仿照iOS/微信tab，略微抬起感 */
  box-shadow: 0 2px 4px rgba(0,0,0,0.01), 0 1.5px 0.5px #e2e2e2;
  font-weight: 700;
}


/* 统计和筛选 */
.stats-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 2% 3% 0 3%;
  /* padding: 0 5px 0 0; */
  height: 6%;
}

.stats-left {
  display: flex;
  align-items: center;
  width: 50%;
  height: 100%;
  gap:8%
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
  gap: 0;
  min-width: 10%;
  height: 100%;
}

.filter {
  appearance: none;
  outline: none;
  border: none;
  background: #ededed;
  border-radius: 18px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60%;
  padding: 6px 30px 6px 18px;
  font-size: 110%;
  color: #333;
  font-weight: 550;
  /* min-width: 30%; */
  /* 右侧三角模拟iOS样式 */
  background-image: url("data:image/svg+xml;utf8,<svg width='16' height='8' viewBox='0 0 16 8' xmlns='http://www.w3.org/2000/svg'><path d='M1 1l7 6 7-6' stroke='%23999' stroke-width='2' fill='none' fill-rule='evenodd'/></svg>");
  background-repeat: no-repeat;
  background-position: right 10px center;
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