// Which page to show for which address.
import { createRouter, createWebHistory } from 'vue-router'
import FighterDetailPage from './pages/FighterDetailPage.vue'
import FighterListPage from './pages/FighterListPage.vue'
import SquadPage from './pages/SquadPage.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: FighterListPage },
    // ":id" is filled from the address, and passed to the page as a prop.
    { path: '/fighters/:id', component: FighterDetailPage, props: true },
    { path: '/squad', component: SquadPage },
    // Any other address goes back to the list.
    { path: '/:anything(.*)*', redirect: '/' },
  ],
  // Back button: return to where you were. New page: start at the top.
  scrollBehavior: (_to, _from, savedPosition) => savedPosition ?? { top: 0 },
})
