<template>
  <!-- <div class="question-bg"></div> -->
  <div class="question-container">
    <div class="question-content">
      <header class="top-bar">
        <router-link class="back-btn" to="/home">
          <div class="back-btn"></div>
        </router-link>
        <div class="progress">{{ currentIndex }}/{{ total }}</div>
        <div class="star-btn" :class="{ active: isStar }" @click="onStar"></div>
      </header>

      <DotIndicator :count="correctCount" />

      <div class="question-scroll-area">
        <div class="question-title">
          {{ question }}
        </div>
      </div>

      <div class="options-scroll-area">
        <div
          v-for="(option, idx) in options"
          :key="idx"
          :class="['option-card', { selected: selectedIndex === idx }]"
          @click="selectOption(idx)"
        >
          <span class="option-label">{{ labels[idx] }}</span>
          <span class="option-content">{{ option }}</span>
        </div>
      </div>

      <footer class="bottom-bar">
        <button class="answer-btn" @click="onShowAnswer">
          看答案
          <div class="underline"></div>
        </button>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import DotIndicator from "./DotIndicator.vue";
import { RouterLink } from "vue-router";

const currentIndex = ref(1);
const total = 10;
const correctCount = ref(2);
const question = ref(
  "这是题目内容，这里可以很长很长很长，如果内容超出区域会出现滚动条，abfbfbfbebbiuefqkecnsuhfeuiffdfdecfasfcsefe"
);
const options = ref([
  "第一个选项内容较短。",
  "第二个选项内容很长很长很长很长很长很长很长很长，足以触发滚动显示。azrgzderxdara",
  "第三个选项。",
  "第四个选项依然支持超长文字，这样就很灵活。",
]);
const selectedIndex = ref(null);
const labels = ["A", "B", "C", "D"];

function selectOption(idx) {
  selectedIndex.value = idx;
}
function onBack() {
  alert("返回上一页");
}
const isStar = ref(false);
function onStar() {
  isStar.value = !isStar.value;
  alert("收藏功能暂未实现");
}
function onShowAnswer() {
  alert("答案展示");
}
</script>

<style scoped>
.question-container {
  position: fixed;
  inset: 0;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
  /* background: linear-gradient(to bottom, #fff7d6 0%, #e8fadf 100%); */
}

.question-content {
  width: 100vw;
  height: 100vh;
  max-width: 100vw;
  max-height: 100vh;
  position: relative;
  background: linear-gradient(
    to bottom,
    #ffd6e5 0%,
    /* 柔粉色 */ #f9e7f7 35%,
    /* 淡淡紫粉，平滑过渡 */ #d2f3e7 100% /* 柔和绿色（非荧光，近薄荷/玉色） */
  );
  z-index: 2;
  display: flex;
  flex-direction: column;
  pointer-events: auto;
  box-shadow: none;
}

@media (min-width: 1200px) {
  .question-content {
    width: 420px;
    max-width: 420px;
    height: 99vh;
    max-height: 99vh;
    border-radius: 22px;
    background: linear-gradient(
      to bottom,
      #ffd6e5 0%,
      /* 柔粉色 */ #f9e7f7 35%,
      /* 淡淡紫粉，平滑过渡 */ #d2f3e7 100%
        /* 柔和绿色（非荧光，近薄荷/玉色） */
    );
    box-shadow: 0 0 16px 2px rgba(0, 0, 0, 0.08);
  }
}

.top-bar {
  /* display: flex; */
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  /* position: absolute; */
  align-items: center;
  justify-content: center;
  margin-top: 5%;
  height: 4%;
  /* font-size: 20px; */
  margin-bottom: 0;
  padding: 0 3%;
  /* flex-shrink: 0; */
}
.back-btn {
  background-image: url("../assets/back.png");
  height: 100%;
  width: 100%;
  background-size: contain;
  background-repeat: no-repeat;
}
.star-btn {
  background-image: url("../assets/star.png");
  height: 100%;
  width: 100%;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: right;
}
.star-btn.active {
  background-image: url("../assets/star-active.png");
  height: 80%;
  width: 100%;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: right;
}
.progress {
  color: #bcbcbc;
  font-size: 110%;
  text-align: center;
}

.question-scroll-area {
  max-height: 25%;
  min-height: 15%;
  overflow-y: auto;
  margin-top: 3%;
  margin-bottom: 5%;
  padding: 0 3%;
  flex-shrink: 0;
}
.question-title {
  font-size: 150%;
  font-weight: bold;
  line-height: 1.2;
  word-break: break-all;
}

.options-scroll-area {
  flex: 1;
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 5%;
  margin-bottom: 10%;
  padding: 2% 2%;
}

.option-card {
  display: flex;
  align-items: flex-start;
  gap: 8px;

  background: rgba(255, 255, 255, 0.25); /* 白色+低透明 */
  border: 1.5px solid rgba(230, 230, 230, 0.45); /* 细灰边 */
  box-shadow: 0 2px 12px rgba(180, 180, 180, 0.06);
  transition: border 0.16s, box-shadow 0.16s, background 0.16s;
  backdrop-filter: blur(1.5px); /* 现代毛玻璃磨砂感，可选 */

  border-radius: 18px;
  padding: 5% 5%;
  font-size: 120%;
  height: 10%;
  overflow-y: auto;
  cursor: pointer;
  border: 2px solid transparent;
}
.option-card.selected {
  border: 2px solid #fec84b;
  box-shadow: 0 2px 8px rgba(254, 200, 75, 0.1);
}
.option-label {
  font-weight: bold;
  font-size: 18px;
  width: 30px;
  flex-shrink: 0;
  color: #bcbcbc;
  text-align: center;
  line-height: 1.3;
  user-select: none;
  margin-top: 2px;
}
.option-card.selected .option-label {
  color: #fec84b;
}
.option-content {
  flex: 1;
  word-break: break-all;
  line-height: 1.45;
}

.bottom-bar {
  margin-top: auto;
  display: flex;
  justify-content: center;
  padding-bottom: 24px;
  padding-top: 8px;
  background: transparent;
  position: sticky;
  bottom: 0;
  z-index: 2;
}

.answer-btn {
  background: none;
  border: none;
  color: #222;
  font-size: 18px;
  font-weight: 500;
  cursor: pointer;
  position: relative;
  padding: 0;
  outline: none;
}
.answer-btn .underline {
  height: 4px;
  width: 36px;
  background: #fd5555;
  border-radius: 2px;
  margin: 0 auto;
  margin-top: 4px;
}
</style>
