<template>
  <div class="dot-indicator">
    <span
      v-for="i in 3"
      :key="i"
      :class="['dot', { active: i <= count }]"
    ></span>
  </div>
</template>

<script setup>
defineProps({ count: Number }) // 0~3
</script>

<style scoped>
.dot-indicator {
  display: flex;
  gap: 2%;
  margin: 5% 0 3% 5%;
  justify-content: flex-start;
  height: 2%;
}
.dot {
  height: 80%;
  aspect-ratio: 1/1;
  /* height: 3ch; */
  background: #d8e3e7;
  border-radius: 50%;
  display: inline-block;
  transition: background 0.2s;
}
.dot.active {
  background: #57d18d;
}
</style>
