import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '@/views/HomePage.vue';
import Year4InternshipView from '@/views/Year4InternshipView.vue';
import AllIndividualProjectsView from '@/views/AllIndividualProjectsView.vue';
import authState from '@/utils/auth';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from) {
    if (to.hash && from.name) {
      const navEl = typeof document !== 'undefined' ? document.querySelector('.navbar') : null;
      const navHeight = navEl ? navEl.offsetHeight : (window.innerWidth <= 1024 ? 48 : 44);
      return { el: to.hash, top: navHeight, behavior: 'instant' };
    }
    return { top: 0 };
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/year-4-internship',
      name: 'year-4-internship',
      component: Year4InternshipView,
    },
    {
      path: '/individual-projects',
      name: 'individual-projects',
      component: AllIndividualProjectsView,
    },
    // Example protected admin route demonstrating navigation guard enforcement
    {
      path: '/admin',
      name: 'admin',
      component: HomePage, // Protected dashboard component
      meta: {
        requiresAuth: true,
      },
    },
    // Catch-all route to redirect back to home
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
});

/**
 * Global Navigation Guard:
 * Prevents unauthenticated users from accessing protected admin routes.
 * While real data authorization must be enforced on the backend, this guard
 * prevents sensitive administrative UI layouts and client bundles from leaking.
 */
router.beforeEach((to, from, next) => {
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (!authState.isAuthenticated()) {
      // User is not authenticated; redirect to home (or login page)
      next({
        path: '/',
        query: { redirect: to.fullPath },
      });
      return;
    }
  }
  next();
});

export default router;
