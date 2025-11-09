<template>
  <div class="custom-select" ref="root" @click="toggle">
    <div class="select-display">
      {{ modelValue }}
    </div>
    <div class="select-dropdown" v-if="showDropdown">
      <div
        v-for="item in options"
        :key="item"
        :class="['dropdown-item', { active: item === modelValue }]"
        @click.stop="select(item)"
      >
        {{ item }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
const props = defineProps({
  modelValue: String,
  options: Array
})
const emit = defineEmits(['update:modelValue'])
const showDropdown = ref(false)
const root = ref()

const toggle = () => (showDropdown.value = !showDropdown.value)
const select = (item) => {
  emit('update:modelValue', item)
  showDropdown.value = false
}
const handleClick = (e) => {
  if (!root.value.contains(e.target)) showDropdown.value = false
}
onMounted(() => document.addEventListener('mousedown', handleClick))
onBeforeUnmount(() => document.removeEventListener('mousedown', handleClick))
</script>

<style scoped>
.custom-select {
  position: relative;
  display: inline-block;
  min-width: 95px;
  /* min-height: 80px; */
  user-select: none;
  vertical-align: middle;
}

.select-display {
  background: #ededed;
  border-radius: 18px;
  padding: 7px 30px 7px 18px;
  font-size: 110%;
  color: #333;
  font-weight: 550;
  cursor: pointer;
  display: flex;
  align-items: center;
  min-width: 68px;
  /* min-height: 110%; */
  position: relative;
  /* 箭头背景图 */
  background-image: url("data:image/svg+xml;utf8,<svg width='16' height='8' viewBox='0 0 16 8' xmlns='http://www.w3.org/2000/svg'><path d='M1 1l7 6 7-6' stroke='%23999' stroke-width='2' fill='none' fill-rule='evenodd'/></svg>");
  background-repeat: no-repeat;
  background-position: right 10px center;
}

.select-dropdown {
  position: absolute;
  left: 0;
  top: 110%;
  z-index: 99;
  background: #ededed;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.07);
  min-width: 100%;
  padding: 7px 0;
  margin-top: 3px;
}
.dropdown-item {
  padding: 10px 24px 10px 18px;
  font-size: 18px;
  color: #222;
  cursor: pointer;
  border-radius: 6px;
  transition: background 0.13s;
  font-weight: 500;
}
.dropdown-item.active,
.dropdown-item:hover {
  background: #d7d7d7;
  font-weight: 700;
}
</style>
