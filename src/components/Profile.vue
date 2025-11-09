<template>
  <transition name="drawer-fade">
    <div v-if="show" class="drawer-mask" @click.self="onClose">
      <div class="drawer-panel">
        <div class="profile-top">
          <img class="avatar" src="/public/vite.svg" />
          <div class="nickname">{{ user.nickname }}</div>
        </div>
        <div class="menu-list">
          <router-link to="/question-bank" class="menu-btn">
             <img src="../assets/stack.png" class="icon-profile" alt="stack"/> 
            题库</router-link>
          <div class="menu-row">
            <router-link to="/statistics" class="menu-btn-small">
                <img src="../assets/statistics.png" class="icon-profile-small" alt="statistics"/> 
            <div>数据</div></router-link>
            <router-link to="/wrong-book" class="menu-btn-small">
                <img src="../assets/wrongbook.svg" class="icon-profile-small" alt="wrongbook"/> 
            <div>错题</div></router-link>
          </div>
          <div class="menu-row">
            <router-link to="/favorite" class="menu-btn-small">
                <img src="../assets/favorite.png" class="icon-profile-small" alt="favorite"/> 
            <div>收藏</div></router-link>
            <router-link to="/learned-book" class="menu-btn-small">
                <img src="../assets/learnedbook.svg" class="icon-profile-small" alt="learnedbook"/> 
            <div>已学</div></router-link>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
defineProps({
  show: Boolean,
  user: Object,
})
const emit = defineEmits(['close'])

function onClose() {
  emit('close')
}
</script>

<style scoped>
home-container {
     position: fixed; 
    left: 0;
    top: 0;
    /* position: relative;  */
    min-height: 100%; 
     width: 100%; 
     z-index: 2000;
     /* height: 100vh; */
    overflow: hidden;
    display: flex;
    /* justify-content: center; */
  }

.drawer-mask {
  position: fixed;
  inset: 0;
   z-index: 2000;
  background: rgba(0,0,0,0.18);
  display: flex;
  align-items: stretch;
}
.drawer-panel {
  width: 70%;
  /* min-width: 300px; */
  /* max-width: 320px; */
  background: #fff;
  box-shadow: 4px 0 32px #0002;
  padding: 25% 0 0 0;
  /* border-top-right-radius: 28px; */
  /* border-bottom-right-radius: 28px; */
  display: flex;
  flex-direction: column;
  align-items: center;
}
.profile-top {
    width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 40%;
}
.avatar {
  width: 20%;
  aspect-ratio: 1/1;
  border-radius: 50%;
  border: 1.5px solid #c9c2c2;
  margin-bottom: 5%;
}
.nickname {
  font-weight: bold;
  font-size: 100%;
}
.menu-list {
  width: 86%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12%;
  align-items: center;
}
.menu-btn {
  width: 100%;
  height: 23%;
  border-radius: 16px;
  border: none;
  background: #ededed;
  font-size: 120%;
  font-weight: bold;
  text-decoration: none;
  color: #222;
  display: flex;
  align-items: center;
  gap: 20%;
  justify-content: center;
  margin-bottom: 10px;
  transition: background .18s;
}
.menu-btn-small {
  width: 50%;
  height: 100%;
  font-size: 100%;
  font-weight: bold;
  text-decoration: none;
  color:#222;
  border-radius: 16px;
  background: #ededed;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 0;
}
.menu-row {
  width: 100%;
  height: 20%;
  display: flex;
  justify-content: space-between;
  /* justify-content: center; */
  gap: 12%;
}



.icon-profile{
    margin-left: -25%;
    width: 15%;
    /* height: 50%; */
}
.icon-profile-small{
    /* margin: 15%; */
    width: 30%;
}
.drawer-fade-enter-active, .drawer-fade-leave-active {
  transition: all .22s cubic-bezier(.6,1.4,.55,1);
}
.drawer-fade-enter-from, .drawer-fade-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}



@media (min-width: 1200px) {
    .drawer-mask {
      width: 420px;
      /* height: 99%; */
       top: 2px;
       bottom: 2px;
      position: relative;
       /* margin-bottom: 2%;  */
       /* box-shadow: 0 0 16px 2px rgba(0,0,0,0.08); */
      border-radius: 22px;
      /* background: rgba(255,255,255,0.04); */
    }
    .drawer-panel{
      border-top-left-radius: 22px; 
    border-bottom-left-radius: 22px; 
    }
}
</style>

