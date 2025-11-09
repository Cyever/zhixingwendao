import { createRouter, createWebHistory } from 'vue-router'
const routes = [
    { path: '/', redirect: '/home' },
    { path: '/login', name: 'Login', component: () => import('../components/Login.vue') },
    { path: '/home', name: 'Home', component: () => import('../components/Home.vue') },
    { path: '/question-bank', name: 'QuestionBank', component: () => import('../components/QuestionBank.vue') },
    { path: '/exercise', name: 'Exercise', component: () => import('../components/Exercise.vue') },
    { path: '/wrong-book', name: 'WrongBook', component: () => import('../components/WrongBook.vue') },
    { path: '/favorite', name: 'Favorite', component: () => import('../components/Favorite.vue') },
    { path: '/statistics', name: 'Statistics', component: () => import('../components/Statistics.vue') },
    { path: '/learned-book', name: 'LearnedBook', component: () => import('../components/Learnedbook.vue') },
  ]
  
  const router = createRouter({
    history: createWebHistory(),
    routes
  })
  
  export default router