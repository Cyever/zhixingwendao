<template>
  <div class="container">
    <div class="content">
      <header class="top-bar">
        <router-link class="back-btn" to="/home">
          <div class="back-btn"></div>
        </router-link>
        <div class="headline">所有题库</div>
      </header>

      <div class="head-bar">
        <div class="bar"></div>
        <span class="headline-small">公开题库</span>
      </div>
      <div class="bank-scroll">
        <div class="bank-grid">
          <div v-for="item in publicBanks" :key="item.id" class="bank-item">
            <div class="bank-cover"></div>
            <div class="bank-title">{{ item.name }}</div>
          </div>
        </div>
      </div>

      <div class="head-bar">
        <div class="bar"></div>
        <span class="headline-small">我的题库</span>
      </div>
      <div class="bank-scroll">
        <div class="bank-grid">
          <!-- 新建题库按钮 -->
          <div class="bank-item">
            <div class="bank-cover plus-cover">
              <div class="plus"></div>
            </div>
            <div class="bank-title">新建题库</div>
          </div>

          <!-- 你的题库列表 -->
          <div v-for="item in myBanks" :key="item.id" class="bank-item">
            <div class="bank-cover"></div>
            <div class="bank-title">{{ item.name }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
const publicBanks = [
  { id: 1, name: '英语四级' },
  { id: 2, name: '大学物理' },
  { id: 3, name: '心理学基础' },
  { id: 4, name: '心理学基础' },
  { id: 5, name: '心理学基础' },
  { id: 6, name: '心理学基础' },
];

const myBanks = [
  { id: 1, name: '英语四级' },
  { id: 2, name: '大学物理' },
  { id: 3, name: '心理学基础' },
  { id: 4, name: '心理学基础' },
  { id: 5, name: '心理学基础' },
  { id: 6, name: '心理学基础' },
];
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
  position: relative;
  width: 100%;
  height: 4%;
  display: flex;
  align-items: center;
  margin-top: 7%;
  padding: 0;
}

.back-btn {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  background-image: url('../assets/back.png');
  height: 100%;
  width: 36px;
  background-size: contain;
  background-repeat: no-repeat;
}

.headline {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-size: 120%;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
  width: max-content;
}

.head-bar {
  display: flex;
  align-items: center;
  height: 6%;
  margin: 3% 3% 0% 3%;
  gap: 6%;
}

.bar {
  width: 5%;
  max-width: 13px;
  height: 65%;
  border-radius: 6px;
  background: #bdbdbd;
}

.headline-small {
  font-size: 110%;
  font-weight: 600;
}

.bank-scroll {
  width: 80%;
  height: 40%;
  margin: 3% auto;
  overflow-y: auto;
  box-sizing: border-box;
  border-radius: 8px;
}

.bank-grid {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: 40% 40%;
  gap: 4% 16%;
  justify-content: space-between;
  align-content: flex-start;
  box-sizing: border-box;
}

.bank-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.bank-cover {
  width: 100%;
  aspect-ratio: 3/3.6;
  background: #dedede;
  border-radius: 8px;
  margin-bottom: 10px;
  box-sizing: border-box;
}

.bank-title {
  text-align: center;
  font-size: 110%;
  color: #222;
  font-weight: 500;
  word-break: break-word;
  line-height: 1.2;
}

/* 新建题库加号样式 */
.plus-cover {
  display: flex;
  align-items: center;
  justify-content: center;
}

.plus {
  width: 40%;
  aspect-ratio: 1/1;
  background-image: url('../assets/add.png');
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
}
</style>
