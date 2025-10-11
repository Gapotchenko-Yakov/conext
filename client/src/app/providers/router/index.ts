import { AboutPageAsync } from '@/pages/AboutPage';
import { HomePageAsync } from '@/pages/HomePage';
import { ProfilePageAsync } from '@/pages/ProfilePage';
import type { AppRoutes, RoutePaths } from '@/shared/config/router';
import type { Component } from 'vue';
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

export type AppRoute = RouteRecordRaw & {
  path: (typeof RoutePaths)[keyof typeof RoutePaths];
  name: (typeof AppRoutes)[keyof typeof AppRoutes];
  component: Component | (() => Promise<Component>);
};

const routes: AppRoute[] = [
  {
    path: '/',
    name: 'home',
    component: HomePageAsync,
  },
  {
    path: '/about',
    name: 'about',
    component: AboutPageAsync,
  },
  {
    path: '/profile/:id',
    name: 'profile',
    component: ProfilePageAsync,
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
