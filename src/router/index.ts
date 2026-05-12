import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

// 路由配置
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Layout',
    component: () => import('@components/Layout.vue'),
    redirect: '/home',
    children: [
      {
        path: '/home',
        name: 'Home',
        component: () => import('@views/home/index.vue'),
        meta: {
          title: '首页',
          icon: 'home',
        },
      },
      {
        path: '/settings',
        name: 'Settings',
        component: () => import('@views/settings/index.vue'),
        meta: {
          title: '设置',
          icon: 'settings',
        },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@views/NotFound.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

// 路由守卫
router.beforeEach((to, _from, next) => {
  // 设置页面标题
  document.title = to.meta?.title ? `${to.meta.title} - Tauri Vue Scaffold` : 'Tauri Vue Scaffold';
  next();
});

export default router;
