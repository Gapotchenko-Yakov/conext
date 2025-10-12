import { createApp } from 'vue';
import { router } from './app/providers';
import { App } from './app/ui';
import './index.css';
import { globalComponents } from './shared/config';

const app = createApp(App);
app.use(router);
globalComponents.forEach(({ name, component }) => app.component(name, component));
app.mount('#app');
