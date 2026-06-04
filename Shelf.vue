<template>
  <div class="relative w-full h-screen bg-[#191919] text-[#e0dacb] flex flex-col overflow-hidden font-mono select-none">
    <!-- Starry background and grid overlays -->
    <div class="absolute inset-0 bg-[#121212] z-0"></div>
    <div class="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#e0dacb_1px,transparent_1px),linear-gradient(to_bottom,#e0dacb_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] z-0"></div>

    <!-- Header Section matching Marginalia guidelines -->
    <header class="relative z-10 w-full px-6 py-4 border-b border-[#2d2c2a] flex justify-between items-center bg-[#191919]/90 backdrop-blur-md">
      <!-- Left Editorial branding -->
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
          class="px-4 py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all bg-[#2c2b29] text-[#dfd5c6] border border-[#3e3c38] font-bold shadow-inner"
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

      <!-- Right custom active actions -->
      <div class="flex items-center gap-3">
        <div class="hidden md:flex items-center gap-2 bg-[#141414] px-3 py-1.5 border border-[#2d2d2d] rounded-sm text-[8px] text-[#8c857b] tracking-wider">
          <span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
          <span>CHRONICLE CORE ONLINE</span>
        </div>
        <button 
          @click="addRandomClassic"
          class="px-3.5 py-1.5 rounded-sm bg-[#dfd5c6] text-[#191919] font-bold font-mono text-[10px] tracking-widest uppercase border border-[#b2aa9e] shadow-sm hover:bg-[#cfc8bc] active:scale-95 transition-all duration-150 flex items-center gap-1 cursor-pointer"
        >
          <span>+ Add Classic</span>
        </button>
      </div>
    </header>

    <!-- Top Statistics Grid Cards -->
    <div class="relative z-10 px-6 py-4 bg-[#141414]/80 border-b border-[#2d2c2a] grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="border border-[#2d2c2a] bg-[#191919] p-3 rounded-xs relative text-left">
        <span class="text-[8px] text-[#8c857b] uppercase font-mono tracking-widest">Books Finished</span>
        <div class="text-xl font-serif font-extrabold text-amber-500 mt-1 flex items-baseline gap-1.5">
          <span>{{ finishedCount }}</span>
          <span class="text-[9px] text-[#8c857b] font-mono font-normal">classics</span>
        </div>
      </div>
      <div class="border border-[#2d2c2a] bg-[#191919] p-3 rounded-xs relative text-left">
        <span class="text-[8px] text-[#8c857b] uppercase font-mono tracking-widest">Reading Now</span>
        <div class="text-xl font-serif font-extrabold text-cyan-400 mt-1 flex items-baseline gap-1.5">
          <span>{{ readingCount }}</span>
          <span class="text-[9px] text-[#8c857b] font-mono font-normal">active</span>
        </div>
      </div>
      <div class="border border-[#2d2c2a] bg-[#191919] p-3 rounded-xs relative text-left">
        <span class="text-[8px] text-[#8c857b] uppercase font-mono tracking-widest">Highlights Saved</span>
        <div class="text-xl font-serif font-extrabold text-[#dfd5c6] mt-1 flex items-baseline gap-1.5">
          <span>{{ highlightsCount }}</span>
          <span class="text-[9px] text-[#8c857b] font-mono font-normal">annotations</span>
        </div>
      </div>
      <div class="border border-[#2d2c2a] bg-[#191919] p-3 rounded-xs relative text-left">
        <span class="text-[8px] text-[#8c857b] uppercase font-mono tracking-widest">Reviews Completed</span>
        <div class="text-xl font-serif font-extrabold text-[#dfd5c6] mt-1 flex items-baseline gap-1.5">
          <span>24</span>
          <span class="text-[9px] text-[#8c857b] font-mono font-normal">reflections</span>
        </div>
      </div>
    </div>

    <!-- Main Workspace -->
    <div class="flex-1 w-full relative z-10 flex overflow-hidden flex-col md:flex-row">
      <!-- Left Area: Filters & Wood Shelf list -->
      <main class="flex-1 overflow-y-auto p-6 flex flex-col justify-between" style="scrollbar-width: thin;">
        <div class="space-y-6">
          <!-- Filters Row -->
          <div class="flex justify-between items-center border-b border-[#2d2c2a] pb-2">
            <div class="flex items-center gap-1">
              <button 
                @click="statusFilter = 'All'"
                class="px-3 py-1 text-[9px] uppercase tracking-wider rounded-xs border cursor-pointer transition-all"
                :class="statusFilter === 'All' ? 'bg-[#dfd5c6] text-[#191919] border-[#dfd5c6] font-bold' : 'border-[#2d2c2a] text-[#8c857b] hover:text-[#dfd5c6]'"
              >
                All ({{ bookStore.books.length }})
              </button>
              <button 
                @click="statusFilter = 'Finished'"
                class="px-3 py-1 text-[9px] uppercase tracking-wider rounded-xs border cursor-pointer transition-all"
                :class="statusFilter === 'Finished' ? 'bg-[#dfd5c6] text-[#191919] border-[#dfd5c6] font-bold' : 'border-[#2d2c2a] text-[#8c857b] hover:text-[#dfd5c6]'"
              >
                Finished ({{ finishedCount }})
              </button>
              <button 
                @click="statusFilter = 'Reading'"
                class="px-3 py-1 text-[9px] uppercase tracking-wider rounded-xs border cursor-pointer transition-all"
                :class="statusFilter === 'Reading' ? 'bg-[#dfd5c6] text-[#191919] border-[#dfd5c6] font-bold' : 'border-[#2d2c2a] text-[#8c857b] hover:text-[#dfd5c6]'"
              >
                Reading ({{ readingCount }})
              </button>
              <button 
                @click="statusFilter = 'To Read'"
                class="px-3 py-1 text-[9px] uppercase tracking-wider rounded-xs border cursor-pointer transition-all"
                :class="statusFilter === 'To Read' ? 'bg-[#dfd5c6] text-[#191919] border-[#dfd5c6] font-bold' : 'border-[#2d2c2a] text-[#8c857b] hover:text-[#dfd5c6]'"
              >
                To Read ({{ toReadCount }})
              </button>
            </div>
            <span class="text-[9px] text-[#8c857b] tracking-wider uppercase font-mono">Archive Vault</span>
          </div>

          <!-- The Immersive virtual 3D layered Bookshelf -->
          <div class="relative py-12 px-4 rounded-sm border border-[#2d2d2a]/30 bg-[#141414]/30 overflow-hidden pr-8">
            <!-- Backboard horizontal plank grooves -->
            <div class="absolute inset-y-0 left-0 right-0 border-b border-[#2d2c2a]/20 pointer-events-none" style="background-image: repeating-linear-gradient(0deg, transparent, transparent 48px, rgba(45, 44, 42, 0.1) 48px, rgba(45, 44, 42, 0.1) 50px); background-size: 100% auto;"></div>

            <!-- Vertical angled side planks (retro bookcase visual) -->
            <div class="absolute inset-y-0 left-0 w-2.5 bg-[#1f1e1c] border-r border-[#2a2927]"></div>
            
            <!-- Books spine container row with isometric shadow projections -->
            <div class="relative z-10 flex flex-wrap items-end justify-center md:justify-start gap-3 pl-3 pr-2 min-h-[300px]">
              
              <!-- 3D CSS Spine Layout for each book -->
              <div 
                v-for="(book, index) in filteredBooks" 
                :key="book.id"
                @click="selectBook(book)"
                @mouseenter="hoveredIndex = index"
                @mouseleave="hoveredIndex = null"
                class="book-3d-wrap relative cursor-pointer select-none transition-all duration-300 transform origin-bottom flex"
                :class="[
                  selectedBook?.id === book.id ? 'active-book-focus scale-105' : 'hover:-translate-y-3',
                ]"
                :style="{
                  height: getBookHeight(book),
                  width: getBookWidth(book),
                  perspective: '400px'
                }"
              >
                <!-- Shadows -->
                <div class="absolute bottom-[-10px] left-[-4px] right-[-4px] h-[10px] bg-black/40 blur-sm rounded-full origin-top pointer-events-none transform rotateX-[70deg] z-0"></div>

                <!-- 3D Spine Front Plate -->
                <div 
                  class="spine-front w-full h-full border border-black/35 relative overflow-hidden flex flex-col justify-between items-center p-3 select-none transition-all duration-300 shadow-xl"
                  :style="{ 
                    backgroundColor: book.coverColor,
                    borderColor: book.accentColor + '55',
                    transform: hoveredIndex === index || selectedBook?.id === book.id ? 'rotateY(0deg) translateZ(5px)' : 'rotateY(-15deg)'
                  }"
                >
                  <!-- Spine Engravings -->
                  <div 
                    class="absolute inset-[3px] border border-dashed pointer-events-none"
                    :style="{ borderColor: book.accentColor + '55' }"
                  ></div>

                  <!-- Book status rib ribbon -->
                  <div 
                    class="w-full text-center text-[7.5px] font-bold py-0.5 border-b uppercase tracking-widest leading-none shrink-0"
                    :style="{ 
                      color: book.textColor, 
                      borderColor: book.accentColor + '33',
                      backgroundColor: book.accentColor + '1a'
                    }"
                  >
                    {{ book.status }}
                  </div>

                  <!-- Rotary Text (Golden/accent book title printed vertically) -->
                  <div class="flex-1 flex items-center justify-center py-4 w-full overflow-hidden">
                    <span 
                      class="font-serif font-extrabold text-xs tracking-widest text-center select-none truncate inline-block block uppercase"
                      :style="{ 
                        color: book.textColor || '#dfd5c6',
                        writingMode: 'vertical-rl',
                        textOrientation: 'mixed'
                      }"
                    >
                      {{ book.title }}
                    </span>
                  </div>

                  <!-- Bottom publisher label stamp -->
                  <div 
                    class="w-5 h-5 border rounded-full flex items-center justify-center shrink-0"
                    :style="{ borderColor: book.accentColor + '44', color: book.accentColor }"
                  >
                    <span class="text-[7px] font-mono leading-none">M</span>
                  </div>
                </div>

                <!-- 3D Book Side Depth Plane (visible when isometric-angled) -->
                <div 
                  class="spine-side absolute top-0 right-0 h-full w-[24px] origin-right pointer-events-none bg-black/30 bg-gradient-to-l from-black/55 to-black/10 border-l border-t border-b border-black/40 transition-all duration-300"
                  :style="{
                    transform: 'rotateY(75deg)',
                    transformStyle: 'preserve-3d',
                    opacity: hoveredIndex === index || selectedBook?.id === book.id ? '0.1' : '0.85'
                  }"
                ></div>
              </div>

              <!-- Empty shelf notifier -->
              <div v-if="filteredBooks.length === 0" class="w-full py-16 text-center text-[#8c857b] font-serif italic text-xs">
                This level of the bookshelf holds no volumes currently matching your catalog parameters.
              </div>

            </div>

            <!-- Heavy solid wooden supporting board shadow shelf plank at bottom -->
            <div class="relative w-full h-4 bg-gradient-to-b from-[#3a352d] to-[#1c1a16] border border-[#2a2721] rounded-xs shadow-[0_10px_20px_rgba(0,0,0,0.5)] z-20 flex justify-between px-6 items-center text-[8px] text-[#2c2721]">
              <span>VOL. {{ filteredBooks.length }} MAPPED</span>
              <span>LITTERATUR HYLLA</span>
            </div>
          </div>
        </div>

        <!-- BOTTOM AREA: Custom Reading Streak Matrix Grid (Gutenberg styled) -->
        <div class="border-t border-[#2d2c2a] pt-4 mt-6 space-y-3">
          <div class="flex justify-between items-center text-[9.5px]">
            <span class="font-mono text-amber-500 uppercase tracking-widest font-bold flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
              📅 Scribe's Reading Streak Chronicle
            </span>
            <span class="text-[#8c857b] font-mono uppercase">Streak: <span class="text-amber-400 font-bold">24 consecutive days</span></span>
          </div>

          <!-- Streak Calendar matrix -->
          <div class="bg-[#141414]/80 border border-[#2d2c2a] p-3 rounded-xs flex flex-col gap-2">
            <!-- Render calendar squares (15 cols x 7 rows) -->
            <div class="flex gap-2 overflow-x-auto pb-1" style="scrollbar-width: none;">
              <!-- 15 Columns of days -->
              <div v-for="colIndex in 18" :key="colIndex" class="flex flex-col gap-1 shrink-0">
                <div 
                  v-for="rowIndex in 7" 
                  :key="rowIndex" 
                  class="w-[10px] h-[10px] rounded-xs transition-colors duration-300 relative group"
                  :class="getStreakColorClass(colIndex, rowIndex)"
                >
                  <!-- Tooltip -->
                  <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block bg-[#121212] border border-[#dfd5c6] text-[7.5px] font-mono text-[#dfd5c6] p-1 rounded-sm whitespace-nowrap z-50 shadow-xl">
                    {{ getStreakDateLabel(colIndex, rowIndex) }}: Mapped active reading
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Labels -->
            <div class="flex justify-between items-center text-[8px] text-[#8c857b] font-mono">
              <div class="flex gap-4">
                <span>◀ {{ monthsAgoLabel(4) }}</span>
                <span>{{ monthsAgoLabel(2) }}</span>
                <span>Today ▶</span>
              </div>
              <div class="flex items-center gap-1.5 pr-2">
                <span>Less</span>
                <div class="w-2 h-2 rounded-xs bg-[#1a1a19] border border-[#2d2d2c]"></div>
                <div class="w-2 h-2 rounded-xs bg-amber-950/40 border border-amber-900/30"></div>
                <div class="w-2 h-2 rounded-xs bg-[#c28c46]/40 border border-[#c28c46]/60"></div>
                <div class="w-2 h-2 rounded-xs bg-amber-500"></div>
                <span>More</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- Right Side Area: Detailed Volume Card inspection -->
      <aside 
        class="w-full md:w-96 border-t md:border-t-0 md:border-l border-[#2d2e2e] bg-[#141414] p-6 flex flex-col justify-between shrink-0 relative z-20 shadow-[-10px_0_30px_rgba(0,0,0,0.4)] overflow-y-auto"
        style="scrollbar-width: thin;"
      >
        <div class="space-y-6">
          <div class="flex justify-between items-start border-b border-[#2d2c2a] pb-4">
            <div>
              <span class="text-[8px] font-mono uppercase text-[#8c857b] tracking-widest">Selected Reliquary</span>
              <h2 class="text-base font-serif text-[#dfd5c6] font-bold uppercase tracking-wide mt-1 leading-snug">
                Volume Metadata
              </h2>
            </div>
            <span class="text-[#8c857b] text-[8px] font-mono">V.02</span>
          </div>

          <!-- Expanded Detail Card of selected book -->
          <div v-if="selectedBook" class="space-y-5">
            <!-- Header layout representing book specifics -->
            <div class="flex gap-4 items-center">
              <div 
                class="w-12 h-18 rounded-xs border border-black/40 shadow-2xl shrink-0 flex flex-col justify-end p-2 text-center"
                :style="{ backgroundColor: selectedBook.coverColor }"
              >
                <div class="text-[8px] font-bold text-white/90 line-clamp-2 leading-tight uppercase font-serif">{{ selectedBook.title.slice(0, 5) }}</div>
              </div>
              <div>
                <span class="inline-flex items-center px-1.5 py-0.5 rounded-xs text-[8px] tracking-wider uppercase font-bold"
                  :style="{ backgroundColor: selectedBook.accentColor + '20', color: selectedBook.accentColor, border: '1px solid ' + selectedBook.accentColor + '40' }"
                >
                  {{ selectedBook.genre }}
                </span>
                <h3 class="font-serif font-extrabold text-[#dfd5c6] text-sm mt-1 leading-snug uppercase">
                  {{ selectedBook.title }}
                </h3>
                <p class="text-[9.5px] text-[#8c857b] mt-0.5 font-mono">By <span class="text-[#cfc8bc] font-bold">{{ selectedBook.author }}</span></p>
              </div>
            </div>

            <!-- Descriptive text matching layout specs -->
            <div class="p-3 bg-[#111111]/70 border border-[#2d2c2a] rounded-xs relative">
              <div class="absolute inset-[2.5px] border border-dashed border-[#2d2c2a]/15 pointer-events-none"></div>
              <p class="text-[10px] text-[#8c857b] leading-relaxed font-sans relative z-10 font-serif italic text-left">
                "{{ selectedBook.description || '一位作者隐藏于羊皮卷尺背后的传家之说，于时空中留下回响。' }}"
              </p>
            </div>

            <!-- Properties block: Country, Year, Status dropdown -->
            <div class="space-y-2.5">
              <span class="text-[8px] font-mono uppercase text-[#8c857b] tracking-widest block">Specifications</span>
              <div class="grid grid-cols-2 gap-2 text-[9.5px] font-mono">
                <div class="p-2 border border-[#282725] bg-[#1a1917] rounded-xs space-y-0.5">
                  <span class="text-[#8c857b] block text-[8px]">Origin Realm</span>
                  <span class="text-[#dfd5c6] font-bold">{{ selectedBook.country }}</span>
                </div>
                <div class="p-2 border border-[#282725] bg-[#1a1917] rounded-xs space-y-0.5">
                  <span class="text-[#8c857b] block text-[8px]">Epoch Chrono</span>
                  <span class="text-[#dfd5c6] font-bold">{{ selectedBook.year }} A.D.</span>
                </div>
              </div>

              <!-- Interactive interactive Status slider -->
              <div class="p-3 border border-[#2d2c2a] bg-[#171614] rounded-xs space-y-2 text-left">
                <div class="flex justify-between items-center text-[8.5px]">
                  <span class="text-[#8c857b] uppercase font-mono tracking-widest">Active Reading Status</span>
                  <span class="text-amber-500 font-bold uppercase">{{ selectedBook.status }}</span>
                </div>
                <div class="grid grid-cols-3 gap-1">
                  <button 
                    @click="updateStatus(selectedBook.id, 'Reading')"
                    class="py-1 text-[8px] font-bold tracking-wider rounded-xs border uppercase cursor-pointer transition-colors"
                    :class="selectedBook.status === 'Reading' ? 'bg-cyan-950/40 text-cyan-400 border-cyan-500/50 shadow-inner' : 'border-[#2d2c2a] text-[#8c857b] hover:text-[#dfd5c6] bg-transparent'"
                  >
                    Reading
                  </button>
                  <button 
                    @click="updateStatus(selectedBook.id, 'Finished')"
                    class="py-1 text-[8px] font-bold tracking-wider rounded-xs border uppercase cursor-pointer transition-colors"
                    :class="selectedBook.status === 'Finished' ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/50 shadow-inner' : 'border-[#2d2c2a] text-[#8c857b] hover:text-[#dfd5c6] bg-transparent'"
                  >
                    Finished
                  </button>
                  <button 
                    @click="updateStatus(selectedBook.id, 'To Read')"
                    class="py-1 text-[8px] font-bold tracking-wider rounded-xs border uppercase cursor-pointer transition-colors"
                    :class="selectedBook.status === 'To Read' ? 'bg-amber-950/40 text-amber-500 border-amber-500/50 shadow-inner' : 'border-[#2d2c2a] text-[#8c857b] hover:text-[#dfd5c6] bg-transparent'"
                  >
                    To Read
                  </button>
                </div>
              </div>
            </div>

            <!-- Connective tags -->
            <div class="space-y-1.5 text-left">
              <span class="text-[8px] font-mono uppercase text-[#8c857b] tracking-widest">Conceptual Keywords</span>
              <div class="flex flex-wrap gap-1.5">
                <span 
                  v-for="tag in selectedBook.tags" 
                  :key="tag"
                  class="px-2 py-0.5 rounded-xs text-[8px] font-mono tracking-wider border hover:bg-[#1a1917]"
                  :style="{ color: selectedBook.accentColor, borderColor: selectedBook.accentColor + '30', backgroundColor: selectedBook.accentColor + '08' }"
                >
                  #{{ tag }}
                </span>
              </div>
            </div>
          </div>

          <!-- Empty select prompt card -->
          <div v-else class="h-[300px] flex flex-col items-center justify-center text-center space-y-2.5">
            <div class="w-10 h-10 rounded-full border border-dashed border-[#2d2c2a] flex items-center justify-center text-[#8c857b]">
              📚
            </div>
            <p class="text-[10px] text-[#8c857b] font-serif italic max-w-xs px-4">
              "Select a classic leather-bound spine standing on the bookshelf to inspect its historical annotations, origin parameters and cognitive fields."
            </p>
          </div>
        </div>

        <!-- Detail trigger button to open Notes -->
        <div v-if="selectedBook" class="border-t border-[#2d2c2a] pt-4 mt-6">
          <button 
            @click="readBookAndReflect(selectedBook.id)"
            class="w-full py-2.5 bg-[#dfd5c6] text-[#191919] font-bold font-mono text-[10px] tracking-widest uppercase border border-[#b2aa9e] shadow-md hover:bg-[#cfc8bc] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <svg class="w-3.5 h-3.5 text-[#1a1a19]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>Write Thoughts & Notes</span>
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useBookStore } from './book.js';

const bookStore = useBookStore();
const router = useRouter();

const statusFilter = ref('All');
const selectedBook = ref(null);
const hoveredIndex = ref(null);

const finishedCount = computed(() => bookStore.books.filter(b => b.status === 'Finished').length);
const readingCount = computed(() => bookStore.books.filter(b => b.status === 'Reading').length);
const toReadCount = computed(() => bookStore.books.filter(b => b.status === 'To Read').length);

const highlightsCount = computed(() => {
  return bookStore.books.reduce((acc, book) => acc + (book.tags ? book.tags.length * 6 : 14), 0);
});

const filteredBooks = computed(() => {
  if (statusFilter.value === 'All') return bookStore.books;
  return bookStore.books.filter(b => b.status === statusFilter.value);
});

onMounted(() => {
  bookStore.initStore();
  if (bookStore.books.length > 0) {
    selectedBook.value = bookStore.books[0];
  }
});

function selectBook(book) {
  selectedBook.value = book;
}

function updateStatus(bookId, status) {
  bookStore.updateBookStatus(bookId, status);
  if (selectedBook.value && selectedBook.value.id === bookId) {
    selectedBook.value.status = status;
  }
}

function getBookHeight(book) {
  // Return varied authentic heights based on book size
  if (book.id === 'scifi') return '250px';
  if (book.id === 'horror') return '220px';
  if (book.id === 'romance') return '235px';
  return '210px';
}

function getBookWidth(book) {
  // Return varied authentic spine widths based on page sizes
  if (book.id === 'scifi') return '44px';
  if (book.id === 'horror') return '36px';
  if (book.id === 'romance') return '40px';
  return '38px';
}

function readBookAndReflect(bookId) {
  router.push({ path: '/notes', query: { bookId } });
}

// Gutenberg reading streak matrix generators
function getStreakColorClass(col, row) {
  const sumVal = (col * 3 + row * 7) % 19;
  if (sumVal > 15) return 'bg-amber-500 shadow-[0_0_4px_#f59e0b]'; // Highly active reading day
  if (sumVal > 10) return 'bg-[#c28c46]/60 border border-[#c28c46]/45'; // Medium active
  if (sumVal > 4) return 'bg-amber-950/30 border border-amber-900/15'; // Slightly active
  return 'bg-[#1a1a19] border border-[#2d2d2c]'; // Empty read day
}

function getStreakDateLabel(col, row) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthName = months[(col + row) % 12];
  const dayName = row + col * 2;
  return `${monthName} ${dayName}`;
}

function monthsAgoLabel(offset) {
  const d = new Date();
  d.setMonth(d.getMonth() - offset);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[d.getMonth()];
}

const customClassicsList = [
  {
    id: 'critique',
    title: '纯粹理性批判',
    author: '伊曼努尔·康德',
    genre: 'philosophy',
    coverColor: '#1a1b15',
    accentColor: '#ebdca5',
    textColor: '#ebdca5',
    country: '德国',
    year: '1781',
    tags: ['COGNITION', 'LOGIC', 'MIND'],
    description: '对人类理性和先天认识形式的批判性探路。重新划定了理性认识的终极界线。',
    readingDate: '',
    thoughts: '',
    reminderActive: true,
    status: 'To Read'
  },
  {
    id: 'feynman',
    title: '物理讲义',
    author: '理查德·费曼',
    genre: 'scifi',
    coverColor: '#0a1d1e',
    accentColor: '#ddaa55',
    textColor: '#eef8ff',
    country: '美国',
    year: '1964',
    tags: ['PHYSICS', 'QUANTUM', 'ENERGY'],
    description: '用最生动简练的笔法破解时空、电性、热学、微观粒子引力的旷世圣典。',
    readingDate: '',
    thoughts: '',
    reminderActive: true,
    status: 'To Read'
  }
];

let customClassIndex = 0;
function addRandomClassic() {
  if (customClassIndex >= customClassicsList.length) {
    alert("Archives lists are temporarily fully loaded in active workspace memory.");
    return;
  }
  const match = customClassicsList[customClassIndex++];
  bookStore.books.push(match);
  selectedBook.value = match;
  bookStore.syncToLocalStorage();
}
</script>

<style scoped>
.book-3d-wrap {
  transform-style: preserve-3d;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.spine-front {
  transform-style: preserve-3d;
  backface-visibility: hidden;
}

.active-book-focus {
  transform: scale(1.05) translateZ(10px) !important;
  box-shadow: 0 15px 35px rgba(0,0,0,0.6);
}
</style>
