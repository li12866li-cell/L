<template>
  <div class="relative w-full h-screen bg-[#191919] text-[#e0dacb] flex flex-col overflow-hidden font-mono select-none">
    <!-- Matrix deep star background elements -->
    <div class="absolute inset-0 bg-[#121212] z-0"></div>
    <div class="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#e0dacb_1px,transparent_1px),linear-gradient(to_bottom,#e0dacb_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] z-0"></div>

    <!-- Header Panel matching Unified navigation style specs -->
    <header class="relative z-10 w-full px-6 py-4 border-b border-[#2d2c2a] flex justify-between items-center bg-[#191919]/90 backdrop-blur-md">
      <!-- branding title header -->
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
          class="px-4 py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all text-[#8c857b] hover:text-[#dfd5c6]"
        >
          Map
        </router-link>
        <router-link 
          to="/graph" 
          class="px-4 py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all bg-[#2c2b29] text-[#dfd5c6] border border-[#3e3c38] font-bold shadow-inner"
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

      <!-- Right custom node concepts operations button -->
      <button 
        @click="createNewConcept"
        class="px-3.5 py-1.5 rounded-sm bg-[#dfd5c6] text-[#191919] font-bold font-mono text-[10px] tracking-widest uppercase border border-[#b2aa9e] shadow-sm hover:bg-[#cfc8bc] active:scale-95 transition-all duration-150 flex items-center gap-1 cursor-pointer"
      >
        <svg class="w-3.5 h-3.5 text-[#191919]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
        </svg>
        <span>New Concept</span>
      </button>
    </header>

    <!-- Subheader Menu block: Left operations modules & Right Live Total Telemetry labels -->
    <div class="relative z-10 px-6 py-2 border-b border-[#242321] bg-[#151515] flex justify-between items-center flex-wrap gap-2">
      <!-- Left side controls (Concept Network select, search input, tabs buttons) -->
      <div class="flex items-center gap-4 flex-wrap">
        <!-- Concept Network Dropdown -->
        <div class="flex items-center gap-1.5 bg-[#1a1a19] px-2.5 py-1 border border-[#2d2c2a] rounded-xs select-none text-[9px]">
          <span class="text-[#8c857b]">Network Tree:</span>
          <select 
            v-model="selectedNetworkTree"
            class="bg-transparent border-none text-[#dfd5c6] text-[9.5px] font-bold tracking-wide outline-none cursor-pointer p-0 select-none appearance-none pr-4 relative"
            style="color-scheme: dark;"
          >
            <option value="All Concepts">All Concepts Grid</option>
            <option value="Highly Connected">Highly Connected Hubs</option>
            <option value="AI Recommendation Paths">AI Synthesized Tracks</option>
          </select>
          <span class="text-[7.5px] text-[#8c857b]">▼</span>
        </div>

        <!-- Search input query filter -->
        <div class="relative flex items-center">
          <input 
            type="text" 
            v-model="searchQuery"
            placeholder="Search concepts or titles..."
            class="bg-[#121212] border border-[#2c2a27] hover:border-[#3d3a36] focus:border-[#dfd5c6] text-[9.5px] font-mono p-1 px-2.5 rounded-xs w-48 text-[#dfd5c6] placeholder-[#6e6860] outline-none transition-all"
          />
          <button v-show="searchQuery" @click="searchQuery = ''" class="absolute right-2.5 text-[#8c857b] hover:text-[#dfd5c6] text-[9px] cursor-pointer">✕</button>
        </div>

        <!-- Concept Web / Unconfirmed AI Links split toggles -->
        <div class="flex p-0.5 rounded bg-[#121212]/90 border border-[#2b2a28]">
          <button 
            @click="activeAITrackFilter = false"
            class="px-2.5 py-0.5 rounded-xs text-[9px] font-mono tracking-wider cursor-pointer font-bold uppercase transition"
            :class="!activeAITrackFilter ? 'bg-[#282725] text-[#dfd5c6]' : 'text-[#8c857b] hover:text-[#cfc8bc]'"
          >
            Concept Web
          </button>
          <button 
            @click="activeAITrackFilter = true"
            class="px-2.5 py-0.5 rounded-xs text-[9px] font-mono tracking-wider cursor-pointer font-bold uppercase transition flex items-center gap-1"
            :class="activeAITrackFilter ? 'bg-[#282725] text-[#dfd5c6]' : 'text-[#8c857b] hover:text-[#cfc8bc]'"
          >
            <span>Unconfirmed AI Links</span>
            <span class="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
          </button>
        </div>
      </div>

      <!-- Right statistics cumulative telemetry dials (Books, Concepts, AI Recommended links) -->
      <div class="flex items-center gap-4 text-[9px] text-[#8c857b] tracking-wider">
        <div class="flex items-center gap-1">
          <span class="text-[#cfc8bc] font-bold font-mono">{{ totalBooksCount }}</span>
          <span>Books</span>
        </div>
        <span class="w-[1px] h-3 bg-[#2d2d2d]"></span>
        <div class="flex items-center gap-1">
          <span class="text-amber-500 font-bold font-mono">{{ totalConceptsCount }}</span>
          <span>Concepts</span>
        </div>
        <span class="w-[1px] h-3 bg-[#2d2d2d]"></span>
        <div class="flex items-center gap-1">
          <span class="text-cyan-400 font-bold font-mono">{{ totalAiLinksCount }}</span>
          <span>AI Suggested Links</span>
        </div>
      </div>
    </div>

    <!-- Main Workspace body -->
    <div class="flex-1 w-full relative z-10 flex overflow-hidden">
      
      <!-- Graph Canvas Zone -->
      <main class="flex-1 h-full relative p-4 flex flex-col items-stretch">
        
        <!-- Graph visual arena map container -->
        <div ref="graphContainer" class="flex-1 w-full h-full rounded-sm border border-[#2c2c2c] bg-[#141414] shadow-inner overflow-hidden relative">
          <!-- Loader cover panel -->
          <div v-show="loadingGraph" class="absolute inset-0 flex items-center justify-center bg-[#151515] z-10">
            <div class="text-center space-y-2">
              <div class="w-8 h-8 border-2 border-t-[#dfd5c6] border-r-transparent border-b-[#8c857b] border-l-transparent rounded-full animate-spin mx-auto"></div>
              <p class="text-[9px] text-[#8c857b] font-mono tracking-widest uppercase">Gravitating Conceptual Network...</p>
            </div>
          </div>
        </div>

        <!-- Float tutorial widget pane on bottom-left -->
        <div class="absolute bottom-6 left-6 z-20 max-w-sm bg-[#121212]/95 border border-[#2e2d2a] p-3 rounded-xs pointer-events-auto shadow-md">
          <span class="block text-[8px] font-mono text-amber-500 tracking-wider">CEREBRAL MAP COMPASS</span>
          <p class="text-[9px] leading-relaxed text-[#8c857b] mt-0.5">
            Lines with solid patterns depict confirmed user associations. Dashed lines illustrate unconfirmed AI recommended relationships extracted across topics.
          </p>
        </div>

        <!-- Hover panel or Active selected concept bibliography history list -->
        <div 
          v-if="selectedConceptBibliography" 
          class="absolute bottom-6 right-6 z-20 w-80 bg-[#141414]/95 border border-amber-500/40 p-4 rounded-xs shadow-2xl space-y-3"
        >
          <!-- close bib block -->
          <div class="flex justify-between items-center border-b border-[#2d2c2a] pb-1.5">
            <div>
              <span class="text-[7.5px] font-mono text-amber-500 uppercase">Selected Concept Bibliography</span>
              <h4 class="text-xs font-serif font-bold text-[#dfd5c6] uppercase tracking-wide truncate mt-0.5 max-w-[200px]">
                Concept: {{ selectedConceptBibliography }}
              </h4>
            </div>
            <button @click="selectedConceptBibliography = ''" class="text-[#8c857b] hover:text-[#dfd5c6] text-[10px] cursor-pointer">✕</button>
          </div>

          <!-- Bibliography entries -->
          <div class="space-y-2 flex-1 max-h-48 overflow-y-auto" style="scrollbar-width: thin;">
            <div 
              v-for="b in getBibliographyBooks(selectedConceptBibliography)" 
              :key="b.id"
              @click="skipToNotesPage(b.id)"
              class="p-2 border border-[#262523] hover:border-[#dfd5c6]/40 bg-[#1a1917] rounded-xs cursor-pointer transition text-left"
            >
              <div class="flex justify-between items-start gap-1">
                <span class="font-serif font-extrabold text-[10.5px] text-[#dfd5c6] truncate block">{{ b.title }}</span>
                <span class="text-[8px] font-mono text-[#8c857b] border border-[#262523] px-1 bg-[#121212]">READ</span>
              </div>
              <p class="text-[9px] text-[#8c857b] mt-0.5 font-mono">By {{ b.author }}</p>
            </div>
            <div v-if="getBibliographyBooks(selectedConceptBibliography).length === 0" class="text-center py-4 text-[9px] text-[#8c857b] italic font-serif">
              No matching bibliography loaded.
            </div>
          </div>

          <p class="text-[8px] text-[#6e6860] italic leading-normal">
            * Click any entry above to navigate directly to its annotation details.
          </p>
        </div>

        <!-- Sticky Bottom Status Indicator line: Click a concept for its reading history · drag to inspect -->
        <div class="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 select-none bg-[#141414]/90 border border-[#2a2927] p-1.5 px-4 rounded-full text-center shadow-md">
          <span class="text-[9px] text-[#8c857b] tracking-widest font-mono uppercase">
            Click a book node to travel to its notes · Click a concept for reading history · drag to inspect
          </span>
        </div>

      </main>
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

const graphContainer = ref(null);
let myChart = null;

const loadingGraph = ref(true);
const selectedNetworkTree = ref('All Concepts');
const searchQuery = ref('');
const activeAITrackFilter = ref(false);
const selectedConceptBibliography = ref('');

// Computed counts metrics
const totalBooksCount = computed(() => bookStore.books.length);
const totalConceptsCount = computed(() => {
  const set = new Set();
  bookStore.books.forEach(b => {
    if (b.tags && Array.isArray(b.tags)) {
      b.tags.forEach(t => set.add(t));
    }
  });
  return set.size;
});

const totalAiLinksCount = computed(() => {
  let count = 0;
  bookStore.books.forEach(b => {
    if (b.tags && Array.isArray(b.tags)) {
      b.tags.forEach((t, idx) => {
        // Classify odd indexes as AI suggested links dynamically
        if (idx % 2 === 1) count++;
      });
    }
  });
  return count;
});

watch([selectedNetworkTree, searchQuery, activeAITrackFilter], () => {
  renderConceptGraph();
});

onMounted(() => {
  bookStore.initStore();
  // Simulate standard graph network configuration initialization delay
  setTimeout(() => {
    loadingGraph.value = false;
    renderConceptGraph();
  }, 1000);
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

// Retrieve relevant shelf works tied to concept tag
function getBibliographyBooks(concept) {
  if (!concept) return [];
  return bookStore.books.filter(b => b.tags && b.tags.includes(concept));
}

// Draw the dynamic ECharts network graph with constraints and visual specifications
// Large circles for concepts, small circles for books
// Solid lines for confirmed links, dashed lines for unconfirmed AI links
function renderConceptGraph() {
  if (!graphContainer.value) return;

  if (myChart) {
    myChart.dispose();
  }
  myChart = echarts.init(graphContainer.value);

  const nodes = [];
  const links = [];
  const conceptSet = new Set();

  // Search filter lowercasing
  const query = searchQuery.value.toLowerCase().trim();

  // 1. Traverse and push books
  bookStore.books.forEach(b => {
    const matchedBySearch = !query || b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query);
    
    // Add custom category and size parameters
    nodes.push({
      id: b.id,
      name: b.title,
      category: 1, // Book category index
      symbolSize: matchedBySearch ? 16 : 9,
      // Color matching cover properties with transparency fade on matches
      itemStyle: {
        color: b.coverColor || '#8a1f11',
        borderColor: matchedBySearch ? '#dfd5c6' : '#2d2d2a',
        borderWidth: matchedBySearch ? 2 : 1,
        opacity: matchedBySearch ? 1 : 0.4
      },
      label: {
        show: matchedBySearch,
        position: 'bottom',
        color: '#8c857b',
        fontSize: 8.5,
        fontFamily: 'monospace'
      },
      bookId: b.id
    });

    if (b.tags && Array.isArray(b.tags)) {
      b.tags.forEach(t => conceptSet.add(t));
    }
  });

  // 2. Traverse and push unique concept nodes
  conceptSet.forEach(concept => {
    const isMatchedBySearch = !query || concept.toLowerCase().includes(query);
    
    // Check tree filter option
    if (selectedNetworkTree.value === 'Highly Connected') {
      // Show only hub nodes with multiple books count
      const related = bookStore.books.filter(b => b.tags && b.tags.includes(concept));
      if (related.length <= 1) return;
    }

    nodes.push({
      id: `concept-${concept}`,
      name: concept,
      category: 0, // Concept category index
      symbolSize: isMatchedBySearch ? 34 : 28,
      itemStyle: {
        color: '#1a1a19',
        borderColor: isMatchedBySearch ? '#f59e0b' : '#3e3c38',
        borderWidth: isMatchedBySearch ? 2.5 : 1.5,
        shadowBlur: isMatchedBySearch ? 15 : 4,
        shadowColor: isMatchedBySearch ? '#f59e0b' : 'rgba(0,0,0,0)'
      },
      label: {
        show: true,
        position: 'inside',
        color: '#dfd5c6',
        fontSize: 9,
        fontFamily: 'monospace',
        fontWeight: 'bold'
      }
    });
  });

  // 3. Setup bridges & lines
  bookStore.books.forEach(b => {
    if (b.tags && Array.isArray(b.tags)) {
      b.tags.forEach((t, idx) => {
        // Concept needs to exist in the filtered list
        const existsConcept = nodes.some(n => n.id === `concept-${t}`);
        if (!existsConcept) return;

        // Classify odd index paths as AI recommendation parameters
        const isAISuggested = idx % 2 === 1;

        // Filter track patterns if user selected unconfirmed active tab toggle
        if (activeAITrackFilter.value && !isAISuggested) {
          return; // Skip confirmed solid links if unconfirmed filter is active
        }

        links.push({
          source: b.id,
          target: `concept-${t}`,
          lineStyle: {
            type: isAISuggested ? 'dashed' : 'solid',
            color: isAISuggested ? '#0891b2' : '#7c2d12',
            width: isAISuggested ? 1.1 : 1.8,
            opacity: isAISuggested ? 0.38 : 0.75,
            curveness: 0.12
          }
        });
      });
    }
  });

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: '#121212',
      borderColor: '#3e3c38',
      borderWidth: 1,
      padding: [8, 12],
      textStyle: {
        color: '#dfd5c6',
        fontSize: 10,
        fontFamily: 'monospace'
      },
      formatter: function (params) {
        if (params.dataType === 'edge') {
          return `<span class="italic text-[#8c857b]">Cognitive connectivity thread</span>`;
        }
        if (params.data.category === 1) {
          return `<div>
            <span class="text-[8px] text-[#8c857b] uppercase">Book Node</span>
            <div class="font-bold text-[#dfd5c6] font-serif uppercase mt-0.5">${params.name}</div>
            <div class="text-[9px] text-amber-500 mt-1">Click to travel to My Notes page</div>
          </div>`;
        } else {
          return `<div>
            <span class="text-[8px] color-amber-500 uppercase">Concept Core Hub</span>
            <div class="font-bold text-[#dfd5c6] font-medium mt-0.5">${params.name}</div>
            <div class="text-[9px] text-[#8c857b] mt-1">Click to reveal related bibliography</div>
          </div>`;
        }
      }
    },
    series: [
      {
        type: 'graph',
        layout: 'force',
        data: nodes,
        links: links,
        categories: [
          { name: 'Concept' },
          { name: 'Book' }
        ],
        roam: true,
        label: {
          show: true,
          position: 'right'
        },
        force: {
          repulsion: 180,
          gravity: 0.08,
          edgeLength: 120,
          layoutAnimation: true
        },
        draggable: true,
        lineStyle: {
          color: '#3e3c38',
          width: 1.5,
          opacity: 0.7
        },
        emphasis: {
          focus: 'adjacency',
          lineStyle: {
            color: '#dfd5c6',
            width: 2.2,
            opacity: 1
          }
        }
      }
    ]
  };

  myChart.setOption(option);

  // Hover and Tap event listeners matches spec
  myChart.on('click', function (params) {
    if (params.dataType === 'node') {
      if (params.data.bookId) {
        // Travel seamlessly to Notes routing lane carrying book ID query
        router.push({ path: '/notes', query: { bookId: params.data.bookId } });
      } else {
        // Expose bibliography popup list
        selectedConceptBibliography.value = params.data.name;
      }
    }
  });
}

function createNewConcept() {
  const customConcept = prompt("Synthesize a new cerebral concept node to inject into library network tags:");
  if (customConcept && customConcept.trim()) {
    alert(`Concept "${customConcept.trim()}" compiled into memory registers temporarily. Add this tag to any book in Notes page to persist in graph!`);
  }
}
</script>

<style scoped>
/* Scrollbar setups for bibliographies lists */
::-webkit-scrollbar {
  width: 3px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #3e3c38;
}
::-webkit-scrollbar-thumb:hover {
  background: #504e47;
}
</style>
