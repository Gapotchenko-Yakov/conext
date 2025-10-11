import { defineAsyncComponent } from 'vue';

export const AboutPageAsync = defineAsyncComponent(() => import('./AboutPage.vue'));
