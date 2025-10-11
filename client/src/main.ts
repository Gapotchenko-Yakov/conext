import { createApp } from 'vue';
import { App } from './app/ui';
import { router } from './app/providers';
import './index.css';

const app = createApp(App);
app.use(router);
app.mount('#app');
