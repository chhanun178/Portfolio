import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { safeHtmlDirective } from './utils/sanitize';
import './assets/css/style.css';
import { initTheme } from './composables/useTheme';

// Initialize theme preference before rendering
initTheme();

const app = createApp(App);

// Register v-safe-html globally as a safe alternative to v-html
app.directive('safe-html', safeHtmlDirective);

app.use(router);
app.mount('#app');
