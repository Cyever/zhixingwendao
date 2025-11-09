<template>
    <div class="home-container">
      <!-- 背景 -->
      <!-- <img class="bg-img" src="/your-bg.jpg" alt="bg" /> -->
      <!-- 内容遮罩，保证内容和背景分层 -->
      <div class="home-content">
        <!-- 头像 -->
        <img
        src="/public/vite.svg"  alt=""
          class="avatar"
          @click="openDrawer = true"
        />
  
        <!-- 居中卡片按钮 -->
        <router-link to="/question-bank" class="center-card">
          <div class="center-icon">
          </div>
          <div class="center-title">当前题库1111</div>
        </router-link>
  
        <!-- 底部卡片区 -->
        <div class="bottom-cards">
           <router-link to="/exercise" class="card">
             <div class="card-title">Learn</div>
           <div class="card-desc">剩余题数</div>
           </router-link>
           <router-link to="/wrong-book" class="card">
             <div class="card-title">Wrong</div>
           <div class="card-desc">错题数</div>
           </router-link>
        </div>
  
        <!-- 底部导航栏 -->
        <div class="nav-bar">
          <router-link to="/favorite" class="nav-btn">
            <img src="../assets/favorite.png" class="icon" alt="favorite"/>
          </router-link>
          <router-link to="/learned-book" class="nav-btn">
            <img src="../assets/learnedbook.svg" class="icon" alt="learnedbook"/>
          </router-link>
          <router-link to="/statistics" class="nav-btn">
            <img src="../assets/statistics.png" class="icon" alt="statistics"/>
          </router-link>
        </div>

      </div>
    <Profile :show="openDrawer" :user="user" @close="openDrawer = false" />
    </div>

    
  </template>
  
  <script setup>

import { ref } from 'vue'
import Profile from '../Components/Profile.vue'

const openDrawer = ref(false) // 控制弹窗是否显示
const user = ref({
  avatar: 'https://i.imgtg.com/2024/07/18/123456.png',
  nickname: '用户356516',
})
  </script>
  



  <style scoped>
  a {
  text-decoration: none;
  color: inherit;
}
  body {
  margin: 0;
  overflow-x: hidden;
}
  /* 背景全屏 */
  .home-container {
     position: fixed; 
    left: 0;
    top: 0;
    /* position: relative;  */
    min-height: 100%; 
     width: 100%; 
     /* height: 100vh; */
    overflow: hidden;
    display: flex;
    justify-content: center;
  }
  /* .bg-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 0;
  }  */

   .home-content {
    position: fixed;
    /* position: relative; */
    height: 100%; 
     width: 100%; 
    z-index: 2;
    display: flex;
    flex-direction: column;
     align-items: center;
     /* justify-content: center; */
    } 

  /* 头像 */
  .avatar {
    height: 5%;
    aspect-ratio: 1/1;
    border-radius: 50%;
    position: absolute;
    margin-top: 6%;
    left: 4%;
    border: 2px solid #fff;
    background: #fff;
    cursor: pointer;
    box-shadow: 0 1px 8px rgba(0,0,0,.07);
  }
  
  /* 居中卡片 */
  .center-card {
    position: fixed;
    top: 25%;
    margin-bottom: 5%;
    max-width: 30%;
    min-height: 10%;
    max-height: 15%;
    background: rgba(240,240,240,0.88);
    border-radius: 16px;

    padding: 4% 6% 4% 6%;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .center-icon {
    margin-bottom: 5%; 
    width: 80%;
    height: 30px;
    background-image: url('../assets/stack.png');
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
  }
  .center-title {
    font-size: 130%;
    font-weight: bold;
    color: #222;
  }
  
  /* 底部2卡片 */
  .bottom-cards {
    position: fixed;
    top: 65%;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8%; 
    min-height: 20%;
    /* margin-top: auto; */
    /* margin-left: 68px; */
    /* margin-right: 5%; */
     width: 90%;
    /* max-width: 420px; */
  }
  .card {
    background: rgba(255,255,255,0.88);
    border-radius: 14px;
    box-shadow: 0 1px 7px rgba(0,0,0,0.06);
    padding: 18px 34px;
    flex: 1;
    width: 90%;
    min-height: 20%;
    /* min-width: 120px; */
    text-align: center;
    cursor: pointer;
  }
  .card-title {
    font-size: 100%;
    font-weight: bold;
    color: #212121;
  }
  .card-desc {
    color: #666;
    font-size: 14px;
  }
  
  /* 底部导航栏 */
  .nav-bar {
  position: fixed;
  bottom: 3%;
  width: 100%;
  height: 10%;
  display: flex;
  justify-content: center;
  gap: 18%;
  z-index: 9;
}
  .nav-btn {
    height: 30%;
    background: none;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 3%;
  }
  .icon {
  width: 100%;    /* 控制icon尺寸 */
  height: 100%;
  display: block;
  object-fit: center;
}
  
  /* 响应式 - 桌面端居中窄版显示 */
   @media (min-width: 1200px) {
    .home-content {
      width: 420px;
      height: 99%;
      top: 0.5%;
       /* margin-bottom: 2%;  */
      box-shadow: 0 0 16px 2px rgba(0,0,0,0.08);
      border-radius: 22px;
      background: rgba(255,255,255,0.04);
    }
    .bg-img {
      left: 50%;
      transform: translateX(-50%);
      width: 420px;
      height: 100%;
    }
    .center-card{
      max-width: 80px;
      min-height: 50px;
      max-height: 80px;
      padding: 20px 40px 20px 40px;
    }
    .bottom-cards{
      max-width: 370px; 
    }
    .nav-bar {
      width: 420px;
      bottom: 2%;
      height: 12%;
      left: 50%;
      transform: translateX(-50%);
      border-radius: 0 0 22px 22px;
      gap: 65px;
    }
  } 

  </style>
  
