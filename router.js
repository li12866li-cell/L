/**
 * Marginalia Vue Router Configuration / router.js
 * 仅在 router 补充对应路由，保留所有原有页面。
 */
import { createRouter, createWebHashHistory } from 'vue-router';
import Map from './Map.vue';
import Graph from './Graph.vue';
import Notes from './Notes.vue';
import Shelf from './Shelf.vue';
import Yearbook from './Yearbook.vue';

// 兼容占位组件，维持与原有主轨（Search / Profile）的优雅衔接
const ViewPlaceholder = (title) => ({
  template: `
    <div class="relative w-full h-screen bg-[#191919] text-[#e0dacb] flex flex-col justify-center items-center overflow-hidden font-mono select-none">
      <div class="space-y-4 text-center max-w-md p-6 border border-[#2d2c2a] bg-[#141414] rounded-sm shadow-xl">
        <span class="text-[8px] text-amber-500 tracking-[0.3em] uppercase">Marginalia Route Anchor</span>
        <h2 class="text-base font-serif font-bold text-[#dfd5c6] uppercase tracking-wider">${title} Area</h2>
        <p class="text-[10px] text-[#8c857b] leading-relaxed">
          This view is a route placeholder. Return to Shelf, Map, Graph, or Notes to inspect the complete interactive experience.
        </p>
        <button onclick="window.history.back()" class="mt-2 px-4 py-1.5 bg-[#dfd5c6] text-[#191919] font-bold text-[9px] tracking-widest uppercase rounded-xs cursor-pointer hover:bg-[#cfc8bc] transition-colors">
          Return Back
        </button>
      </div>
    </div>
  `
});

const routes = [
  { path: '/', redirect: '/shelf' },
  { path: '/search', component: ViewPlaceholder('Search') },
  { path: '/shelf', component: Shelf },
  { path: '/map', component: Map },
  { path: '/graph', component: Graph },
  { path: '/notes', component: Notes },
  { path: '/yearbook', component: Yearbook },
  { path: '/profile', component: ViewPlaceholder('Profile') }
];

export const router = createRouter({
  history: createWebHashHistory(),
  routes
});
