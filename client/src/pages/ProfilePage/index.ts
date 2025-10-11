import { defineAsyncComponent } from 'vue';

export const ProfilePageAsync = defineAsyncComponent(() => import('./ProfilePage.vue'));
