import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { safeHtmlDirective } from './utils/sanitize';
import './assets/css/style.css';
import { initTheme } from './composables/useTheme';
import { initLanguage } from './composables/useLanguage';
import { applyColdBackground } from './components/background/coldBackground';
import { applyMinimalistPatternBackground } from './components/background/minimalistPatternBackground';
import { initGlobalImageLoading } from './utils/imageLoading';

// Initialize theme, backgrounds, image loading skeletons, and language preferences before rendering
initTheme();
applyColdBackground();
applyMinimalistPatternBackground();
initGlobalImageLoading();
initLanguage();

const app = createApp(App);

// Register v-safe-html globally as a safe alternative to v-html
app.directive('safe-html', safeHtmlDirective);

app.use(router);
app.mount('#app');
