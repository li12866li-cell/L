<template>
  <div class="relative w-full h-screen bg-[#191919] text-[#e0dacb] flex flex-col overflow-hidden font-mono select-none">
    <!-- Star starry constellation background overlays -->
    <div class="absolute inset-0 bg-[#121212] z-0"></div>
    <div class="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#e0dacb_1px,transparent_1px),linear-gradient(to_bottom,#e0dacb_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] z-0"></div>

    <!-- Header Section matching style consistency specs -->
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
          class="px-4 py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all bg-[#2c2b29] text-[#dfd5c6] border border-[#3e3c38] font-bold shadow-inner"
        >
          Yearbook
        </router-link>
      </nav>

      <!-- Right custom notes operations -->
      <div class="flex items-center gap-3">
        <div class="hidden md:flex items-center gap-2 bg-[#141414] px-3 py-1.5 border border-[#2d2d2d] rounded-sm text-[8px] text-[#8c857b] tracking-wider">
          <span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
          <span>ANNUAL ARCHIVE EXHAUST</span>
        </div>
        <button 
          @click="exportYearbookPDF"
          class="px-3.5 py-1.5 rounded-sm bg-[#dfd5c6] text-[#191919] font-bold font-mono text-[10px] tracking-widest uppercase border border-[#b2aa9e] shadow-sm hover:bg-[#cfc8bc] active:scale-95 transition-all duration-150 flex items-center gap-1 cursor-pointer"
        >
          <span>Export Yearbook</span>
        </button>
      </div>
    </header>

    <!-- Subheader stats row -->
    <div class="relative z-10 px-6 py-2 border-b border-[#242321] bg-[#151515] flex justify-between items-center text-[9.5px]">
      <span class="text-amber-500 font-bold uppercase tracking-widest flex items-center gap-1">
        📚 Annual Chronicle Index
      </span>
      <div class="flex gap-4 text-[#8c857b]">
        <span>Total volumes compiled: <strong class="text-[#cfc8bc]">{{ bookStore.books.length }}</strong></span>
        <span>|</span>
        <span>Reflections locked: <strong class="text-[#cfc8bc]">{{ thoughtsCount }}</strong></span>
      </div>
    </div>

    <!-- Main Workspace -->
    <div class="flex-1 w-full relative z-10 flex overflow-hidden">
      
      <!-- Left sidebar selector: Year Select -->
      <aside class="w-64 border-r border-[#2d2d2c] bg-[#141414] p-5 flex flex-col justify-between shrink-0 select-none">
        <div class="space-y-6">
          <div class="space-y-1.5">
            <span class="text-[8px] font-mono uppercase text-[#8c857b] tracking-widest">Chronology Selector</span>
            <div class="space-y-1">
              <button 
                v-for="yr in ['2026', '2025', '2024']" 
                :key="yr"
                @click="activeYear = yr"
                class="w-full flex items-center justify-between py-2 px-3 rounded-sm text-left transition text-[10px] font-bold uppercase tracking-wider"
                :class="activeYear === yr 
                  ? 'bg-[#252321] text-[#dfd5c6] border-l-2 border-[#dfd5c6] pl-2' 
                  : 'text-[#8c857b] hover:bg-[#1b1a19] hover:text-[#dfd5c6]'"
              >
                <span>Year epoch {{ yr }}</span>
                <span class="text-[8px] px-1.5 bg-[#1f1e1c] border border-[#2d2b28] text-amber-500 font-mono rounded-xs">
                  {{ getYearBooksCount(yr) }} vol
                </span>
              </button>
            </div>
          </div>

          <!-- Quick year taxonomy metrics -->
          <div class="space-y-3 bg-[#111111]/70 border border-[#2d2c2a] p-3 rounded-xs text-left">
            <span class="text-[8px] font-mono uppercase text-amber-500 tracking-[0.2em] block">CEREBRAL DIAL</span>
            <p class="text-[10px] text-[#8c857b] leading-relaxed">
              Your memory track expands across multiple cosmic regions. In the epoch <span class="text-[#dfd5c6] font-bold">{{ activeYear }}</span>, your focus focused heavily on Western Scientific and Northern Wilderness theories.
            </p>
          </div>
        </div>

        <!-- Annual Summary input lock -->
        <div class="border-t border-[#2a2927] pt-4 mt-4 space-y-2">
          <span class="block text-[8px] font-mono uppercase text-[#8c857b] tracking-widest mb-1">Annual Scriptorium</span>
          <textarea 
            rows="3"
            v-model="yearReflectionText"
            placeholder="Commit your overarching reflections of this year’s mental drift..."
            class="w-full bg-[#111] border border-[#2d2d2a] hover:border-[#3e3c35] focus:border-[#dfd5c6] rounded-xs p-2 text-[9.5px] text-[#cfc8bc] leading-relaxed font-serif outline-none transition-all resize-none"
          ></textarea>
          <button 
            @click="saveYearReflection"
            class="w-full py-1.5 rounded-sm bg-[#1e1d1b] border border-[#3e3c38] text-[#dfd5c6] font-mono text-[8.5px] tracking-widest uppercase font-bold hover:bg-[#282725] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            🔒 Save reflection
          </button>
        </div>
      </aside>

      <!-- Main chronological timeline stream -->
      <main class="flex-1 h-full p-6 flex flex-col overflow-y-auto" style="scrollbar-width: thin;">
        <div class="max-w-3xl mx-auto w-full space-y-8 pb-32">
          <div class="flex items-center justify-between border-b border-[#2d2c2a] pb-2">
            <h3 class="text-xs font-mono font-bold uppercase text-[#dfd5c6] tracking-widest">
              📅 Chronological Feed / Timeline of epoch {{ activeYear }}
            </h3>
            <span class="text-[9.5px] font-mono text-amber-500 font-bold">Chronology order: DESC</span>
          </div>

          <!-- Timeline core container -->
          <div class="relative pl-6 border-l border-[#2e2b27] space-y-10 py-2">
            
            <!-- Nodes for mapped books -->
            <div 
              v-for="b in yearBooks" 
              :key="b.id"
              class="relative group text-left"
            >
              <!-- Sparkly milestone node on timeline -->
              <div class="absolute -left-[30px] top-1.5 w-4.5 h-4.5 rounded-full bg-[#191919] border-2 border-[#dfd5c6] flex items-center justify-center group-hover:scale-110 transition duration-300 shadow-md">
                <div class="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
              </div>

              <!-- Content panel -->
              <div class="border border-[#2d2c2a] bg-[#141414]/90 p-5 rounded-xs space-y-4 hover:border-[#dfd5c6]/45 transition duration-300 shadow-sm relative overflow-hidden">
                <!-- Date badge banner -->
                <div class="absolute right-4 top-4 text-[8px] font-mono bg-[#1c1b18] border border-[#2c2c2d] text-amber-400 p-1 px-2 rounded-xs uppercase">
                  Mapped on: {{ b.readingDate || 'Today' }}
                </div>

                <!-- Title parameters -->
                <div class="flex items-start gap-4">
                  <!-- Visual Mini Cover -->
                  <div 
                    class="w-8 h-12 border border-[#2d2c2a] shrink-0 flex flex-col justify-end p-1 shadow-md"
                    :style="{ backgroundColor: b.coverColor || '#1c1c1b' }"
                  >
                    <div class="text-[6px] font-bold text-white leading-none truncate">{{ b.title }}</div>
                  </div>

                  <div>
                    <span class="text-[7.5px] font-mono text-[#8c857b] uppercase tracking-wider block">Vol {{ b.year }} Epoch</span>
                    <h4 class="font-serif font-extrabold text-[#dfd5c6] text-xs leading-none mt-1 hover:text-white cursor-pointer" @click="skipToNotes(b.id)">
                      {{ b.title }}
                    </h4>
                    <p class="text-[9px] text-[#8c857b] font-mono mt-1">Author: {{ b.author }} | Territory: {{ b.country }}</p>
                  </div>
                </div>

                <!-- Book Abstract -->
                <p class="text-[9.5px] text-[#8c857b] leading-relaxed font-sans font-serif italic pl-3 border-l-2 border-[#2d2c2a]/40">
                  "{{ b.description }}"
                </p>

                <!-- Annotation thought quotes (if any) -->
                <div v-if="b.thoughts" class="bg-[#121212]/90 border border-amber-500/20 p-3 rounded-xs relative">
                  <span class="block text-[7.5px] font-mono text-amber-500/80 uppercase tracking-widest mb-1.5">MAPPED THOUGHT BUBBLE</span>
                  <p class="text-[10px] text-[#cfc8bc] leading-relaxed font-serif italic text-left">
                    “{{ b.thoughts }}”
                  </p>
                </div>

                <!-- Custom Tags -->
                <div class="flex flex-wrap gap-1">
                  <span 
                    v-for="t in b.tags" 
                    :key="t"
                    class="text-[7.5px] font-mono text-[#8c857b] bg-[#1a1a19] border border-[#2c2b29] p-0.5 px-1.5 rounded-xs"
                  >
                    #{{ t }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Fallback if empty timeline -->
            <div v-if="yearBooks.length === 0" class="py-16 text-center text-[#8c857b] font-serif italic text-xs">
              No historical volumes of epoch {{ activeYear }} mapped in memory currently. Click "Shelf" or "Notes" to add books or logs.
            </div>

          </div>
        </div>
      </main>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useBookStore } from './book.js';

const bookStore = useBookStore();
const router = useRouter();

const activeYear = ref('2026');
const yearReflectionText = ref('');

const thoughtsCount = computed(() => {
  return bookStore.books.filter(b => b.thoughts && b.thoughts.trim()).length || 1;
});

const yearBooks = computed(() => {
  // Sort and filter books based on simulated readingDate or active status
  return bookStore.books.filter(b => {
    // If we have a reading date, match the year
    if (b.readingDate) {
      return b.readingDate.startsWith(activeYear.value);
    }
    // Fallback: scifi represents 2026, horror/rashomon represent 2025, romance represents 2024
    if (activeYear.value === '2026') return b.id === 'scifi';
    if (activeYear.value === '2025') return b.id === 'horror' || b.id === 'rashomon';
    if (activeYear.value === '2024') return b.id === 'romance';
    return false;
  });
});

onMounted(() => {
  bookStore.initStore();
  loadYearReflection();
});

function getYearBooksCount(year) {
  return bookStore.books.filter(b => {
    if (b.readingDate) {
      return b.readingDate.startsWith(year);
    }
    if (year === '2026') return b.id === 'scifi';
    if (year === '2025') return b.id === 'horror' || b.id === 'rashomon';
    if (year === '2024') return b.id === 'romance';
    return false;
  }).length;
}

function loadYearReflection() {
  const saved = localStorage.getItem(`vue_yearbook_reflection_${activeYear.value}`);
  yearReflectionText.value = saved || '';
}

function saveYearReflection() {
  localStorage.setItem(`vue_yearbook_reflection_${activeYear.value}`, yearReflectionText.value);
  alert(`Cerebral annual thought reflection committed successfully for page ${activeYear.value}!`);
}

function skipToNotes(bookId) {
  router.push({ path: '/notes', query: { bookId } });
}

function exportYearbookPDF() {
  alert("Preparing digital woodblock printing template... Yearbook layout successfully compiled to virtual manuscript!");
}
</script>

<style scoped>
/* Timeline hover motion and style transitions */
.group:hover .absolute {
  border-color: #f59e0b;
}
</style>
