import { defineAsyncComponent } from 'vue';

export const HomePageAsync = defineAsyncComponent(() => import('./HomePage.vue'));
