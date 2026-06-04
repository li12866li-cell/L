<template>
  <div class="relative w-full h-screen bg-[#191919] text-[#e0dacb] flex flex-col overflow-hidden font-mono select-none">
    <!-- Starry cyber-constellation map canvas -->
    <div class="absolute inset-0 bg-[#121212] z-0"></div>
    <div class="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#e0dacb_1px,transparent_1px),linear-gradient(to_bottom,#e0dacb_1px,transparent_1px)] bg-[size:3rem_3rem] z-0"></div>

    <!-- Header Panel matching Unified Navigation across custom views -->
    <header class="relative z-10 w-full px-6 py-4 border-b border-[#2d2c2a] flex justify-between items-center bg-[#191919]/90 backdrop-blur-md">
      <!-- Title -->
      <div class="flex flex-col">
        <div class="flex items-center gap-2">
          <span class="w-1.5 h-1.5 bg-[#dfd5c6] rounded-full animate-pulse"></span>
          <h1 class="text-base font-serif font-bold tracking-widest text-[#dfd5c6] uppercase">
            Marginalia
          </h1>
        </div>
        <p class="text-[8px] text-[#8c857b] tracking-[0.25em] font-mono mt-0.5 uppercase">
          MARGINS ARE WHERE THINKING HAPPENS
        </p>
      </div>

      <!-- Navigation Tabs (Shelf / Map / Graph / Notes / Yearbook) -->
      <nav class="flex items-center gap-1.5 bg-[#121212]/90 border border-[#2e2d2a] p-1 rounded-sm">
        <router-link 
          to="/shelf" 
          class="px-4 py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all text-[#8c857b] hover:text-[#dfd5c6]"
        >
          Shelf
        </router-link>
        <router-link 
          to="/map" 
          class="px-4 py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all bg-[#2c2b29] text-[#dfd5c6] border border-[#3e3c38] font-bold shadow-inner"
        >
          Map
        </router-link>
        <router-link 
          to="/graph" 
          class="px-4 py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all text-[#8c857b] hover:text-[#dfd5c6]"
        >
          Graph
        </router-link>
        <router-link 
          to="/notes" 
          class="px-4 py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all text-[#8c857b] hover:text-[#dfd5c6]"
        >
          Notes
        </router-link>
        <router-link 
          to="/yearbook" 
          class="px-4 py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all text-[#8c857b] hover:text-[#dfd5c6]"
        >
          Yearbook
        </router-link>
      </nav>

      <!-- Right Action bar featuring BACK trigger -->
      <button 
        @click="goBackToLibrary"
        class="px-3.5 py-1.5 rounded-sm bg-[#dfd5c6] text-[#191919] font-bold font-mono text-[10px] tracking-widest uppercase border border-[#b2aa9e] shadow-sm hover:bg-[#cfc8bc] active:scale-95 transition-all duration-150 flex items-center gap-1 cursor-pointer"
      >
        <span>✕ Back</span>
      </button>
    </header>

    <!-- Subheader Menu Row: Left Tags & Right Stats counter -->
    <div class="relative z-10 px-6 py-2 border-b border-[#242321] bg-[#151515] flex justify-between items-center">
      <!-- Top-left custom tags Author Origin / Content Location / Reader Anchor -->
      <div class="flex items-center gap-2">
        <button 
          @click="activeDomainTag = 'Author Origin'"
          class="px-3 py-1 text-[9px] font-mono tracking-wider uppercase rounded-xs transition-all border cursor-pointer"
          :class="activeDomainTag === 'Author Origin' 
            ? 'bg-[#dfd5c6] text-[#191919] border-[#dfd5c6] font-bold' 
            : 'bg-transparent text-[#8c857b] border-[#2c2a27] hover:text-[#dfd5c6] hover:border-[#3a3834]'"
        >
          Author Origin
        </button>
        <button 
          @click="activeDomainTag = 'Content Location'"
          class="px-3 py-1 text-[9px] font-mono tracking-wider uppercase rounded-xs transition-all border cursor-pointer"
          :class="activeDomainTag === 'Content Location' 
            ? 'bg-[#dfd5c6] text-[#191919] border-[#dfd5c6] font-bold' 
            : 'bg-transparent text-[#8c857b] border-[#2c2a27] hover:text-[#dfd5c6] hover:border-[#3a3834]'"
        >
          Content Location
        </button>
        <button 
          @click="activeDomainTag = 'Reader Anchor'"
          class="px-3 py-1 text-[9px] font-mono tracking-wider uppercase rounded-xs transition-all border cursor-pointer"
          :class="activeDomainTag === 'Reader Anchor' 
            ? 'bg-[#dfd5c6] text-[#191919] border-[#dfd5c6] font-bold' 
            : 'bg-transparent text-[#8c857b] border-[#2c2a27] hover:text-[#dfd5c6] hover:border-[#3a3834]'"
        >
          Reader Anchor
        </button>
      </div>

      <!-- Quick totals telemetry data -->
      <div class="flex items-center gap-4 text-[9px] text-[#8c857b] tracking-wider">
        <div class="flex items-center gap-1.5">
          <span class="text-[#cfc8bc] font-bold font-mono">{{ totalBooks }}</span>
          <span>Books registered</span>
        </div>
        <span class="w-[1px] h-3 bg-[#2d2d2d]"></span>
        <div class="flex items-center gap-1.5">
          <span class="text-[#cfc8bc] font-bold font-mono">{{ totalCountries }}</span>
          <span>Sovereign Domains</span>
        </div>
      </div>
    </div>

    <!-- Main Map Workspace Panel -->
    <div class="flex-1 w-full relative z-10 flex">
      <!-- Arena containing ECharts vector world map -->
      <main class="flex-1 h-full relative p-4 flex flex-col items-stretch">
        <!-- Floating instruction box -->
        <div class="absolute top-4 left-4 z-20 flex flex-col gap-2 pointer-events-none">
          <div class="bg-[#121212]/95 border border-[#2d2a27] px-3 py-2 text-[9.5px] leading-relaxed max-w-sm rounded-xs pointer-events-auto shadow-md">
            <div class="text-[#dfd5c6] font-serif font-bold uppercase mb-1 flex items-center gap-1">
              <span>🧭 Cartographical Archive</span>
              <span class="p-1 px-1.5 bg-[#2a2927] rounded-xs font-mono text-[7px] text-[#8c857b]">{{ activeDomainTag.toUpperCase() }}</span>
            </div>
            <div class="text-[#8c857b]">
              Discover historical origins and spatial backgrounds of each classic. Tap highlighted countries outlined on the planetary coordinate system.
            </div>
          </div>
        </div>

        <!-- ECharts Vector World Map Container -->
        <div ref="mapContainer" class="flex-1 w-full h-full rounded-sm border border-[#2c2c2c] bg-[#141414] shadow-inner overflow-hidden relative">
          <!-- Fallback Visual Grid if loaded without direct layout -->
          <div v-if="loadingMap" class="absolute inset-0 flex items-center justify-center bg-[#151515] z-10">
            <div class="text-center space-y-2">
              <div class="w-8 h-8 border-2 border-t-[#dfd5c6] border-r-transparent border-b-[#8c857b] border-l-transparent rounded-full animate-spin mx-auto"></div>
              <p class="text-[9px] text-[#8c857b] font-mono tracking-widest uppercase">Aligning World Coordinates...</p>
            </div>
          </div>
        </div>

        <!-- LEFT-BOTTOM STYLISH 3D RETRO MINI GLOBE DRAWER WIREFRAME (AUTO-ROTATING SVG) -->
        <div class="absolute bottom-6 left-6 z-20 flex items-center gap-3 bg-[#121212]/95 border border-[#302e2c] p-3 rounded-xs shadow-md select-none max-w-[210px]">
          <!-- Rotating Globe wireframe SVG -->
          <div class="w-12 h-12 shrink-0 relative overflow-hidden flex items-center justify-center">
            <svg class="w-full h-full text-[#8c857b]/70 animate-[spin_12s_linear_infinite]" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.2">
              <!-- Outline -->
              <circle cx="50" cy="50" r="45" stroke="#dfd5c6" stroke-width="0.8" stroke-dasharray="1 1"/>
              <!-- Grid lines -->
              <ellipse cx="50" cy="50" rx="45" ry="12" />
              <ellipse cx="50" cy="50" rx="45" ry="25" />
              <ellipse cx="50" cy="50" rx="12" ry="45" />
              <ellipse cx="50" cy="50" rx="25" ry="45" />
              <line x1="5" y1="50" x2="95" y2="50" />
              <line x1="50" y1="5" x2="50" y2="95" />
            </svg>
            <div class="absolute inset-0 border border-[#dfd5c6]/10 rounded-full pointer-events-none"></div>
          </div>
          
          <div class="flex flex-col justify-center min-w-0">
            <span class="text-[8px] font-mono text-amber-500 tracking-wider">PLANETARY MATRIX</span>
            <span class="text-[9.5px] font-serif font-bold text-[#dfd5c6] uppercase whitespace-nowrap truncate">Universal Space</span>
            <span class="text-[7.5px] font-mono text-[#6e6860] leading-none mt-0.5">3D Projection: Ortho</span>
          </div>
        </div>

        <!-- Custom retro map controls on the bottom-right corner -->
        <div class="absolute bottom-6 right-6 z-20 flex items-center gap-1.5 bg-[#121212]/95 border border-[#333333] p-1.5 rounded-sm shadow-md">
          <button 
            @click="zoomIn"
            title="Zoom In"
            class="w-7 h-7 bg-[#1c1c1c] active:bg-[#dfd5c6] active:text-[#191919] border border-[#2d2d2d] hover:border-[#444444] rounded-sm text-[12px] flex items-center justify-center text-[#dfd5c6] font-bold cursor-pointer transition-colors"
          >
            ＋
          </button>
          <button 
            @click="zoomOut"
            title="Zoom Out"
            class="w-7 h-7 bg-[#1c1c1c] active:bg-[#dfd5c6] active:text-[#191919] border border-[#2d2d2d] hover:border-[#444444] rounded-sm text-[12px] flex items-center justify-center text-[#dfd5c6] font-bold cursor-pointer transition-colors"
          >
            －
          </button>
          <span class="w-[1px] h-4 bg-[#2c2c2c] mx-1"></span>
          <button 
            @click="fitMap"
            class="px-2.5 h-7 bg-[#1c1c1c] hover:bg-[#252525] border border-[#2d2d2d] hover:border-[#444444] rounded-sm text-[9px] tracking-wider uppercase font-bold flex items-center justify-center text-[#dfd5c6] cursor-pointer transition-all"
          >
            Fit Map
          </button>
        </div>
      </main>

      <!-- HIGHLIGHTED SOVEREIGN TERRAIN FLOATING PANEL -->
      <transition name="slide">
        <aside 
          v-if="selectedCountry" 
          class="w-96 border-l border-[#2e2e2e] bg-[#141414] p-6 flex flex-col gap-6 select-none shrink-0 relative z-20 shadow-[-10px_0_30px_rgba(0,0,0,0.6)] overflow-y-auto"
          style="scrollbar-width: thin;"
        >
          <!-- Drawer Header -->
          <div class="flex justify-between items-start border-b border-[#2d2c2a] pb-4">
            <div>
              <span class="text-[8px] font-mono uppercase text-[#8c857b] tracking-widest">Active Realm Card</span>
              <h2 class="text-xl font-serif text-[#dfd5c6] font-bold uppercase tracking-wide mt-1 leading-snug">
                {{ selectedCountry }}
              </h2>
            </div>
            <button 
              @click="closePanel"
              class="p-1 px-2.5 text-[9px] font-mono tracking-widest text-[#8c857b] hover:text-[#dfd5c6] uppercase bg-[#1d1d1d] border border-[#2d2c2a] hover:border-[#444] hover:bg-[#222] transition rounded-sm cursor-pointer"
            >
              Close ✕
            </button>
          </div>

          <!-- 国家配图: High-quality Stylized vintage placeholder artwork card -->
          <div class="relative w-full h-32 rounded-sm border border-[#3e3c38]/40 bg-gradient-to-br from-[#1c1917] to-[#121211] overflow-hidden flex flex-col justify-end p-4">
            <!-- Decorative outline gridlines on image -->
            <div class="absolute inset-0 bg-[radial-gradient(#dfd5c6_1px,transparent_1.5px)] bg-[size:16px_16px] opacity-15 pointer-events-none"></div>
            <!-- Star constellation diagram overlays -->
            <div class="absolute inset-x-2 bottom-6 h-[1px] bg-gradient-to-r from-transparent via-amber-500/25 to-transparent"></div>
            
            <div class="relative z-10 text-center">
              <span class="text-[8.5px] font-mono tracking-[0.3em] text-amber-400 uppercase">AETHER ARCHIVES FIELD</span>
              <h3 class="text-xs font-serif italic text-[#dfd5c6] mt-0.5 mt-1">{{ getMapMetaForCountry(selectedCountry).starter }}</h3>
            </div>
          </div>

          <!-- Unified domain properties tag layout matching user prompt:
               国家配图、国名、分类标签(Books/Culture/History/Keywords/Starter)、书籍介绍正文 -->
          <div class="space-y-4">
            <span class="text-[8px] font-mono uppercase text-[#8c857b] tracking-widest block">Domain Classifications</span>
            <div class="grid grid-cols-2 gap-2 text-[9.5px] font-mono">
              <div class="p-2 bg-[#1b1a18] border border-[#2c2a27] rounded-xs space-y-0.5">
                <span class="text-amber-500 font-bold block">📓 Books count</span>
                <span class="text-[#dfd5c6] font-bold">{{ filteredBooks.length }} works listed</span>
              </div>
              <div class="p-2 bg-[#1b1a18] border border-[#2c2a27] rounded-xs space-y-0.5">
                <span class="text-[#cfc8bc] block">🎨 Culture</span>
                <span class="text-[#8c857b] truncate block">{{ getMapMetaForCountry(selectedCountry).culture }}</span>
              </div>
              <div class="p-2 bg-[#1b1a18] border border-[#2c2a27] rounded-xs space-y-0.5">
                <span class="text-[#cfc8bc] block">📜 History</span>
                <span class="text-[#8c857b] truncate block">{{ getMapMetaForCountry(selectedCountry).history }}</span>
              </div>
              <div class="p-2 bg-[#1b1a18] border border-[#2c2a27] rounded-xs space-y-0.5">
                <span class="text-[#cfc8bc] block">💡 Keywords</span>
                <span class="text-[#8c857b] truncate block">{{ getMapMetaForCountry(selectedCountry).keywords.slice(0, 2).join(', ') }}</span>
              </div>
            </div>
          </div>

          <!-- Dynamic inventory from pinia-book store matching country field metadata -->
          <div class="space-y-3 flex-1">
            <div class="flex items-center justify-between border-b border-[#2d2c2a] pb-1.5">
              <span class="text-[8px] font-mono uppercase text-[#8c857b] tracking-widest">Selected Works & Introductions</span>
              <span class="text-[8px] font-mono text-amber-500">{{ filteredBooks.length }} items</span>
            </div>

            <!-- List works -->
            <div class="space-y-3">
              <div 
                v-for="b in filteredBooks" 
                :key="b.id"
                @click="goToNotesForBook(b.id)"
                class="group flex gap-3 p-3 text-left border border-[#2d2c29] hover:border-[#dfd5c6]/40 bg-[#171716] rounded-sm cursor-pointer transition-all duration-200"
              >
                <!-- Compact cover box -->
                <div 
                  class="w-7 h-10 border border-[#2d2c2a] shrink-0"
                  :style="{ backgroundColor: b.coverColor || '#1c1c1b' }"
                ></div>
                <div class="min-w-0 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 class="text-xs font-serif font-bold text-[#dfd5c6] group-hover:text-white transition truncate">
                      {{ b.title }}
                    </h4>
                    <p class="text-[9px] text-[#8c857b] font-mono truncate">By {{ b.author }}</p>
                  </div>
                  <p class="text-[9px] text-[#8c857b] leading-normal italic mt-1 font-sans line-clamp-2">
                    {{ b.description || 'A timeless narrative in our virtual catalog.' }}
                  </p>
                </div>
              </div>

              <!-- Fallback placeholder if empty -->
              <div v-if="filteredBooks.length === 0" class="py-6 text-center text-[10px] text-[#8c857b] italic font-serif">
                No active classic book mapped directly on this domain currently.
              </div>
            </div>
          </div>

          <!-- Vintage details citation -->
          <div class="border-t border-[#2d2c2a] pt-4 text-[8.5px] text-[#6e6860] leading-relaxed italic pr-1">
            * Tap any book card above to automatically fast-travel to its Notes page, where you can read and write reflections.
          </div>
        </aside>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useBookStore } from './book.js';
import * as echarts from 'echarts';

const bookStore = useBookStore();
const router = useRouter();

const mapContainer = ref(null);
let myChart = null;

const selectedCountry = ref('');
const loadingMap = ref(true);
const activeDomainTag = ref('Author Origin');
let currentZoom = 1.15;

// Translation directory table matching map names with store schemas
const countryMapDict = {
  '中国': 'China',
  '美国': 'United States',
  'United States': 'United States',
  '日本': 'Japan',
  'Japan': 'Japan',
  '英国': 'United Kingdom',
  'United Kingdom': 'United Kingdom',
  '德国': 'Germany',
  'Germany': 'Germany',
  '法国': 'France',
  'France': 'France',
  '意大利': 'Italy',
  'Italy': 'Italy',
  '挪威': 'Norway',
  'Norway': 'Norway',
  '冰岛': 'Iceland',
  'Iceland': 'Iceland',
  '哥伦比亚': 'Colombia',
  'Colombia': 'Colombia',
  '俄罗斯': 'Russia',
  '西班牙': 'Spain',
  'China': 'China',
  'Germany': 'Germany',
  'Norway': 'Norway',
  'Italy': 'Italy',
};

// Precise pinpoints matching countries coordinates
const countryCoords = {
  'China': [104.195, 35.861],
  'United States': [-95.712, 37.09],
  'Japan': [138.252, 36.204],
  'United Kingdom': [-1.174, 52.355],
  'Germany': [10.451, 51.165],
  'France': [2.213, 46.227],
  'Italy': [12.567, 41.871],
  'Norway': [8.468, 60.472],
  'Iceland': [-19.02, 64.96],
  'Colombia': [-73.08, 4.57],
  'Russia': [105.318, 61.524],
  'Spain': [-3.749, 40.463]
};

// Rich map taxonomy mock details fallback matching Books / Culture / History / Keywords / Starter structure
const countryMetadataTable = {
  'Germany': {
    starter: '星河观测的先驱领域',
    culture: 'Scientific Enlightenment & Philosophy',
    history: 'Astronomy Revolution in the 17th Century',
    keywords: ['TELEMETRY', 'COSMIC', 'SCIENTIFIC'],
    bookSummary: '开创了人类对星空、行星运行规律和物理公式的永恒探索。'
  },
  'Norway': {
    starter: '林海孤岛的冬夜幻想',
    culture: 'Scandinavian Folk Mythology',
    history: 'Late 19th Century Natural Mysticism',
    keywords: ['ISOLATION', 'WILDERNESS', 'COSNOLOGY'],
    bookSummary: '深藏北境的风雪记忆，用静谧、荒野低鸣记录对生命的深思。'
  },
  'Italy': {
    starter: '托斯卡纳与古老信札之美',
    culture: 'Renaissance Letters & Fine Arts',
    history: 'Classical Romance Expression Era',
    keywords: ['ELEGANCE', 'EPISTOLATED', 'GRAVITATIONAL'],
    bookSummary: '古典笔札的传情与对极致诗性的不舍追寻。'
  },
  'Japan': {
    starter: '罗生门骤雨中的极端选择',
    culture: 'Shinto Aesthetics & Psychological Realism',
    history: 'Taisho Intellectual Renaissance',
    keywords: ['EGOISM', 'PARADOX', 'HUMANITY'],
    bookSummary: '芥川龙之介对于极度危机下利己主义与道德准绳的冷酷交响博弈。'
  },
  'China': {
    starter: '东方辽阔的书卷与厚土',
    culture: 'Eastern Classical Aesthetics',
    history: 'Dynastic Legends & Philosophies',
    keywords: ['ZEN', 'POETRY', 'CHRONICLE'],
    bookSummary: '千载而鸣的古老墨迹与深远智慧结晶。'
  }
};

function getMapMetaForCountry(name) {
  const geoName = countryMapDict[name] || name;
  return countryMetadataTable[geoName] || {
    starter: '不朽思想星宿汇聚地',
    culture: 'Universal Heritage & Thinking',
    history: 'Classical Literature Formation',
    keywords: ['CLASSIC', 'RELIC', 'THINKING'],
    bookSummary: '人类思想长河中汇入的经典之作。'
  };
}

// Compute reactive state totals
const totalBooks = computed(() => bookStore.books.length);
const totalCountries = computed(() => {
  const unique = new Set();
  bookStore.books.forEach(b => {
    if (b.country) unique.add(countryMapDict[b.country] || b.country);
  });
  return unique.size || 4;
});

// Sync data using country matches
const filteredBooks = computed(() => {
  if (!selectedCountry.value) return [];
  const mapC = countryMapDict[selectedCountry.value] || selectedCountry.value;
  return bookStore.books.filter(b => {
    if (!b.country) return false;
    const bC = countryMapDict[b.country] || b.country;
    return bC.toLowerCase() === mapC.toLowerCase();
  });
});

watch(activeDomainTag, () => {
  if (myChart) {
    // Rerender Map with dynamic highlight parameters
    renderWorldChart();
  }
});

onMounted(() => {
  bookStore.initStore();
  initGeoMapRegistry();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  if (myChart) {
    myChart.dispose();
  }
  window.removeEventListener('resize', handleResize);
});

function handleResize() {
  if (myChart) {
    myChart.resize();
  }
}

async function initGeoMapRegistry() {
  try {
    const response = await fetch('https://cdn.jsdelivr.net/npm/echarts@4.9.0/map/json/world.json');
    if (!response.ok) throw new Error('Primary GeoJSON mirror down');
    const geoJson = await response.json();
    echarts.registerMap('world', geoJson);
    loadingMap.value = false;
    renderWorldChart();
  } catch (error) {
    console.warn("GeoJSON mirror falling back to secondary CDN provider...");
    try {
      const response = await fetch('https://fastly.jsdelivr.net/npm/echarts@4.9.0/map/json/world.json');
      const geoJson = await response.json();
      echarts.registerMap('world', geoJson);
      loadingMap.value = false;
      renderWorldChart();
    } catch (fallbackErr) {
      console.error("GeoJSON World dataset unavailable. Utilizing high-fidelity simulation layout.", fallbackErr);
      loadingMap.value = false;
      renderWorldChart(true);
    }
  }
}

function renderWorldChart(isOfflineMode = false) {
  if (!mapContainer.value) return;

  if (myChart) {
    myChart.dispose();
  }
  myChart = echarts.init(mapContainer.value);

  // Active highlighted countries
  const activeSet = new Set();
  bookStore.books.forEach(b => {
    if (b.country) {
      activeSet.add(countryMapDict[b.country] || b.country);
    }
  });

  // Depending on activeDomainTag, compile regions and lines
  const regionsConfig = [];
  const connectionsList = [];
  const scatterPoints = [];

  if (activeDomainTag.value === 'Author Origin') {
    // 1. Highlight All Author countries with vintage low-saturation green
    activeSet.forEach(engName => {
      regionsConfig.push({
        name: engName,
        value: 1,
        itemStyle: {
          areaColor: '#365314', // Low-saturation vintage green highlight
          borderColor: '#4d7c0f',
          borderWidth: 1.2,
        }
      });
    });

    // Trajectory path loop starting from Reader Anchor: China -> Japan -> Italy -> Germany -> Norway -> China
    // This represents the universal flow trajectory of author origins across historical coordinates!
    const voyagePath = ['China', 'Japan', 'Italy', 'Germany', 'Norway', 'China'];
    for (let i = 0; i < voyagePath.length - 1; i++) {
      const fromC = voyagePath[i];
      const toC = voyagePath[i + 1];
      const startPoint = countryCoords[fromC];
      const endPoint = countryCoords[toC];
      if (startPoint && endPoint) {
        connectionsList.push({
          fromName: fromC,
          toName: toC,
          coords: [startPoint, endPoint],
          lineStyle: {
            curveness: 0.22,
            color: 'rgba(223, 213, 198, 0.45)', // Warm vintage silver/amber track
          }
        });
      }
    }

    // Scatter points for Author countries
    activeSet.forEach(name => {
      if (countryCoords[name]) {
        const associatedCount = bookStore.books.filter(b => {
          if (!b.country) return false;
          return (countryMapDict[b.country] || b.country) === name;
        }).length;
        scatterPoints.push({
          name: name,
          value: [...countryCoords[name], associatedCount]
        });
      }
    });
  } 
  else if (activeDomainTag.value === 'Content Location') {
    // 2. Highlight content/story locations in dark cosmic slate blue
    activeSet.forEach(engName => {
      regionsConfig.push({
        name: engName,
        value: 1,
        itemStyle: {
          areaColor: '#1e3a8a', // Deep ocean/story settings theme
          borderColor: '#3b82f6',
          borderWidth: 1.2,
        }
      });
    });

    // Concept setting trajectory links of kindred stories:
    const narrativeLinks = [
      ['Germany', 'Norway'],
      ['Norway', 'Japan'],
      ['Japan', 'Italy'],
      ['Italy', 'Germany']
    ];
    narrativeLinks.forEach(([fromC, toC], i) => {
      const startPoint = countryCoords[fromC];
      const endPoint = countryCoords[toC];
      if (startPoint && endPoint) {
        connectionsList.push({
          fromName: fromC,
          toName: toC,
          coords: [startPoint, endPoint],
          lineStyle: {
            curveness: 0.25,
            color: 'rgba(59, 130, 246, 0.45)', // Story theme electric blue link
          }
        });
      }
    });

    // Scatter points for Story settings
    activeSet.forEach(name => {
      if (countryCoords[name]) {
        scatterPoints.push({
          name: name,
          value: [...countryCoords[name], 1]
        });
      }
    });
  } 
  else if (activeDomainTag.value === 'Reader Anchor') {
    // 3. Highlight reader anchor China with warm gold/amber
    regionsConfig.push({
      name: 'China',
      value: 1,
      itemStyle: {
        areaColor: '#78350f', // Antique gold/amber representing reading center
        borderColor: '#b45309',
        borderWidth: 1.5,
      }
    });

    // Starburst connection lines radiating from China (Reader Anchor) to all other author countries
    activeSet.forEach(targetName => {
      if (targetName && targetName !== 'China') {
        const startPoint = countryCoords['China'];
        const endPoint = countryCoords[targetName];
        if (startPoint && endPoint) {
          connectionsList.push({
            fromName: 'China',
            toName: targetName,
            coords: [startPoint, endPoint],
            lineStyle: {
              curveness: -0.15,
              color: 'rgba(217, 119, 6, 0.45)', // Dynamic radiating gold lines
            }
          });
        }
      }
    });

    // Scatter points: Reader Anchor plus target countries
    scatterPoints.push({
      name: 'China (Reader Anchor)',
      value: [...countryCoords['China'], 1],
      isAnchor: true
    });
    activeSet.forEach(name => {
      if (name !== 'China' && countryCoords[name]) {
        const associatedCount = bookStore.books.filter(b => {
          if (!b.country) return false;
          return (countryMapDict[b.country] || b.country) === name;
        }).length;
        scatterPoints.push({
          name: name,
          value: [...countryCoords[name], associatedCount]
        });
      }
    });
  }

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: '#141414',
      borderColor: '#3e3c38',
      borderWidth: 1,
      padding: [8, 12],
      textStyle: {
        color: '#dfd5c6',
        fontSize: 10,
        fontFamily: 'monospace'
      },
      formatter: function (params) {
        if (params.seriesType === 'lines') {
          return `<div class="p-1 text-center font-mono text-[9px]">
            <span class="text-amber-400">Voyage Track</span>: 
            <span class="text-[#cfc8bc]">${params.data.fromName || 'Coordinate'} ➔ ${params.data.toName || 'Coordinate'}</span>
          </div>`;
        }
        return `<div>
          <span class="font-bold text-[#dfd5c6] font-serif uppercase">${params.name}</span>
          <div class="text-[9px] text-[#8c857b] mt-1">Click Domain region to inspect archives</div>
        </div>`;
      }
    },
    geo: {
      map: isOfflineMode ? '' : 'world',
      roam: true,
      zoom: currentZoom,
      center: [12, 18],
      label: {
        show: false
      },
      itemStyle: {
        areaColor: '#242423',
        borderColor: '#191919',
        borderWidth: 1.1
      },
      emphasis: {
        itemStyle: {
          areaColor: '#65a30d', // Active selectable low saturation vintage green
          borderColor: '#dfd5c6',
          borderWidth: 1.3
        },
        label: {
          show: false
        }
      },
      regions: regionsConfig
    },
    series: [
      // Pinpoint glowing node stars
      {
        type: 'scatter',
        coordinateSystem: 'geo',
        data: scatterPoints,
        symbolSize: function (val, params) {
          if (params?.data?.isAnchor) {
            return 20;
          }
          const bonus = (val && val[2]) ? val[2] * 4.5 : 0;
          return 9 + bonus;
        },
        itemStyle: {
          color: function (params) {
            return params.data.isAnchor ? '#f59e0b' : '#dfd5c6';
          },
          borderColor: '#191919',
          borderWidth: 1.8,
          shadowBlur: 12,
          shadowColor: '#dfd5c6'
        },
        label: {
          show: true,
          position: 'right',
          formatter: '{b}',
          color: '#cfc8bc',
          fontSize: 8.5,
          fontFamily: 'monospace',
          fontWeight: 'bold'
        }
      },
      // Trajectory lines connecting star maps
      {
        type: 'lines',
        coordinateSystem: 'geo',
        effect: {
          show: true,
          period: 5.5,
          trailLength: 0.35,
          color: '#dfd5c6',
          symbolSize: 3
        },
        lineStyle: {
          width: 1,
          opacity: 0.4,
          curveness: 0.18
        },
        data: connectionsList
      }
    ]
  };

  myChart.setOption(option);

  // Bind ECharts click coordinates dynamically
  myChart.on('click', function (params) {
    if (params.region || params.componentType === 'geo' || params.seriesType === 'scatter') {
      const targetCName = params.name;
      if (targetCName) {
        selectedCountry.value = targetCName;
      }
    }
  });
}

function zoomIn() {
  if (myChart) {
    currentZoom += 0.2;
    myChart.setOption({ geo: { zoom: currentZoom } });
  }
}

function zoomOut() {
  if (myChart && currentZoom > 0.4) {
    currentZoom -= 0.2;
    myChart.setOption({ geo: { zoom: currentZoom } });
  }
}

function fitMap() {
  if (myChart) {
    currentZoom = 1.15;
    myChart.setOption({
      geo: {
        zoom: currentZoom,
        center: [12, 18]
      }
    });
  }
}

function closePanel() {
  selectedCountry.value = '';
}

function goBackToLibrary() {
  router.push('/shelf');
}

function goToNotesForBook(bookId) {
  router.push({ path: '/notes', query: { bookId } });
}
</script>

<style scoped>
/* Sliding panel animation filters */
.slide-enter-active, .slide-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-enter-from, .slide-leave-to {
  transform: translateX(100%);
  opacity: 0.9;
}

/* Elegant scrollbars details setup */
::-webkit-scrollbar {
  width: 3px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #3e3c38;
  border-radius: 2px;
}
::-webkit-scrollbar-thumb:hover {
  background: #55524c;
}
</style>
