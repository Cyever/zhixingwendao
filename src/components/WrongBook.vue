<template>
  <div class="container">
    <div class="content">
      <!-- 顶部 -->
      <header class="top-bar">
        <router-link class="back-btn" to="/home">
          <div class="back-btn"></div>
        </router-link>
        <div class="search-btn" @click="toggleSearch"></div>
      </header>

      <!-- 导航 -->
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

      <!-- 搜索框 -->
      <div class="search-bar" v-if="showSearch">
        <input
          v-model.trim="keyword"
          type="search"
          class="search-input"
          placeholder="搜索题目或标签"
        />
        <button class="search-clear" v-if="keyword" @click="keyword = ''">清空</button>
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

      <!-- 列表（含加载骨架 & 错误 & 空态） -->
      <div class="question-list">
        <!-- 加载骨架 -->
        <template v-if="loading">
          <div v-for="n in 6" :key="'skel-'+n" class="question-item">
            <div class="skeleton skeleton-line" />
          </div>
        </template>

        <!-- 错误态 -->
        <template v-else-if="error">
          <div class="empty-hint">加载失败：{{ error }}</div>
        </template>

        <!-- 空态 -->
        <template v-else-if="filteredList.length === 0">
          <div class="empty-hint">暂无题目</div>
        </template>

        <!-- 列表 -->
        <template v-else>
          <div
            v-for="item in filteredList"
            :key="item.id"
            class="question-item"
            :title="item.title"
          >
            {{ item.title || '[无题干]' }}
            <small v-if="item.tag" style="opacity:.6;margin-left:6px;">#{{ item.tag }}</small>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import CustomSelect from './CustomSelect.vue';
import { getWrongQuestions } from '../api/study.js';

// 顶部导航
const navList = [
  { key: 'learned', label: '已学', path: '/learned-book' },
  { key: 'wrong',   label: '错题', path: '/wrong-book' },
  { key: 'star',    label: '收藏', path: '/favorite' }
];

// ===== 远程数据状态 =====
const USER_ID = 1;           // 开发期写死；接入登录后换成 store 的 user.id
const loading = ref(false);
const error = ref(null);

const rawList = ref([]);      // 接口原始数据
const viewList = ref([]);     // 页面展示数据：{ id, title, tag, difficulty? }

// ===== 筛选 & 搜索 =====
const optionsList = ref(['全部']);
const filterTag = ref('全部');
const showSearch = ref(false);
const keyword = ref('');

// —— 工具：提取标签（支持数组/字符串/空值）
function extractTag(tags) {
  if (Array.isArray(tags)) {
    return tags[0] || '未分组';
  }
  if (typeof tags === 'string') {
    const t = tags
      .split(/[，,、;；\s]+/)
      .map(s => s.trim())
      .filter(Boolean);
    return t[0] || '未分组';
  }
  return '未分组';
}

// —— 归一化：把接口的数据转成页面需要的字段
function normalizeItem(q) {
  return {
    id: q.id ?? q.question_id ?? Math.random().toString(36).slice(2),
    title: q.content ?? q.title ?? '',       // ← 用 content 当标题
    tag: extractTag(q.tags),
    difficulty: q.difficulty || ''
  };
}




async function loadWrong() {
  try {
    loading.value = true;
    error.value = null;

    const list = await getWrongQuestions(USER_ID, { limit: 100 });
      console.log('接口返回 rawList:', list);
    rawList.value = Array.isArray(list) ? list : [];
    viewList.value = rawList.value.map(normalizeItem);

    // 生成筛选项
    const tagSet = new Set(viewList.value.map(i => i.tag).filter(Boolean));
    optionsList.value = ['全部', ...Array.from(tagSet)];
    if (!optionsList.value.includes(filterTag.value)) {
      filterTag.value = '全部';
    }
  } catch (e) {
    error.value = e?.message || '加载失败';
    viewList.value = [];
    optionsList.value = ['全部'];
  } finally {
    loading.value = false;
  }

}

onMounted(loadWrong);

// —— 搜索 & 筛选合并
const filteredList = computed(() => {
  // 标签过滤
  let list = filterTag.value === '全部'
    ? viewList.value
    : viewList.value.filter(item => item.tag === filterTag.value);

  // 关键词搜索（标题或标签）
  const k = (keyword.value || '').toLowerCase();
  if (!k) return list;

  return list.filter(item => {
    const title = (item.title || '').toLowerCase();
    const tag   = (item.tag   || '').toLowerCase();
    return title.includes(k) || tag.includes(k);
  });
});

function toggleSearch() {
  showSearch.value = !showSearch.value;
  if (!showSearch.value) keyword.value = '';
}

console.log('mock数据：', filteredList)

</script>

<style scoped>
/* ===== 你原有样式保留 ===== */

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
  }
}

.top-bar {
  display: grid;
  grid-template-columns: 8fr 1fr;
  align-items: center;
  justify-content: center;
  margin-top: 7%;
  height: 4%;
  margin-bottom: 0;
  padding: 0 3%;
}
.back-btn{
  background-image:url('../assets/back.png');
  height: 100%;
  width: 100%;
  background-size: contain;
  background-repeat: no-repeat;
}
.search-btn{
  background-image:url('../assets/search.png');
  height: 100%;
  width: 100%;
  background-size: contain;
  background-repeat: no-repeat;
}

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
  transition: background .15s, color .12s;
  outline: none;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}
.switch-btn.active {
  background: #fff;
  color: #111;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.01), 0 1.5px 0.5px #e2e2e2;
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
.stats-right { display:flex; align-items:center; gap:0; min-width:10%; height:100%; }

/* 列表 */
.question-list { margin: 2% 3% 0 3%; overflow-y: auto; }
.question-item {
  font-size: 110%;
  font-weight: 600;
  padding: 5% 0 .5% 0;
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

/* 搜索 */
.search-bar { display:flex; align-items:center; gap:8px; margin: 0 3%; height: 36px; }
.search-input {
  flex: 1; height: 100%;
  border: none; border-radius: 18px; background: #ededed;
  padding: 0 12px; font-size: 14px; outline: none;
}
.search-clear {
  border: none; background: #f0f0f0; border-radius: 12px;
  height: 28px; padding: 0 10px; font-size: 13px; cursor: pointer;
}
/* 统一关掉各浏览器的原生清空按钮 */
.search-input { appearance: none; -webkit-appearance: none; }
.search-input::-webkit-search-cancel-button,
.search-input::-webkit-search-decoration,
.search-input::-webkit-search-results-button,
.search-input::-webkit-search-results-decoration { display: none; }
.search-input::-ms-clear, .search-input::-ms-reveal { display: none; width: 0; height: 0; }

/* 简易骨架 */
.skeleton { position:relative; overflow:hidden; background:#e9e9e9; border-radius:6px; }
.skeleton-line { height: 16px; }
.skeleton::after {
  content:""; position:absolute; inset:0; transform:translateX(-100%);
  background:linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.6) 50%, rgba(255,255,255,0) 100%);
  animation:shimmer 1.2s infinite;
}
@keyframes shimmer { 100% { transform: translateX(100%); } }
</style>
