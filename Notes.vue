<template>
  <div class="relative w-full h-screen bg-[#191919] text-[#e0dacb] flex flex-col overflow-hidden font-mono select-none">
    <!-- Dark vintage blueprint pattern overlay -->
    <div class="absolute inset-0 bg-[#131313] z-0"></div>
    <div class="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#dfd5c6_1px,transparent_1px),linear-gradient(to_bottom,#dfd5c6_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] z-0"></div>

    <!-- Header Section matching Marginalia design guidelines -->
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
          class="px-4 py-1.5 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-all bg-[#2c2b29] text-[#dfd5c6] border border-[#3e3c38] font-bold shadow-inner"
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

      <!-- Right custom notes operations -->
      <div class="flex items-center gap-3">
        <!-- Anniversary active state pill -->
        <div class="hidden md:flex items-center gap-2 bg-[#141414] px-3 py-1.5 border border-[#2d2d2d] rounded-sm text-[8px] text-[#8c857b] tracking-wider">
          <span class="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
          <span>ANNIVERSARY MONITOR ACTIVE</span>
        </div>

        <button 
          @click="createNewNoteTrigger"
          class="px-3.5 py-1.5 rounded-sm bg-[#dfd5c6] text-[#191919] font-bold font-mono text-[10px] tracking-widest uppercase border border-[#b2aa9e] shadow-sm hover:bg-[#cfc8bc] active:scale-95 transition-all duration-150 flex items-center gap-1 cursor-pointer"
        >
          <svg class="w-3.5 h-3.5 text-[#191919]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
          </svg>
          <span>New Note</span>
        </button>
      </div>
    </header>

    <!-- Main Notes workspace -->
    <div class="flex-1 w-full relative z-10 flex overflow-hidden">
      
      <!-- OUTLINE SIDEBAR (Overview, Highlights, etc.) -->
      <aside class="w-72 border-r border-[#2d2d2c] bg-[#141414] p-5 flex flex-col justify-between shrink-0 select-none">
        <div class="space-y-6">
          <!-- Book Picker Selector inside outline -->
          <div class="space-y-2">
            <span class="text-[8px] font-mono uppercase text-[#8c857b] tracking-widest">Select Repository</span>
            <div class="relative">
              <select 
                v-model="selectedBookId"
                class="w-full bg-[#1c1c1a] border border-[#2d2d2b] text-xs text-[#dfd5c6] p-2.5 rounded-sm outline-none focus:border-[#423f3a] font-serif font-bold tracking-wide appearance-none cursor-pointer"
              >
                <option v-for="b in bookStore.books" :key="b.id" :value="b.id">
                  📖 {{ b.title }}
                </option>
              </select>
              <div class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[#8c857b] text-[9px]">
                ▼
              </div>
            </div>
          </div>

          <!-- Vertical Navigation Outline List -->
          <div class="space-y-1.5">
            <span class="text-[8px] font-mono uppercase text-[#8c857b] tracking-widest">Outline Index</span>
            <div class="space-y-0.5">
              <button 
                v-for="item in outlineList" 
                :key="item"
                @click="activeOutline = item"
                class="w-full flex items-center justify-between py-2 px-3 rounded-sm text-left transition text-[10px] font-bold uppercase tracking-wider"
                :class="activeOutline === item 
                  ? 'bg-[#252321] text-[#dfd5c6] border-l-2 border-[#dfd5c6] pl-2' 
                  : 'text-[#8c857b] hover:bg-[#1b1a19] hover:text-[#dfd5c6]'"
              >
                <span class="truncate">{{ item }}</span>
                <span v-if="activeOutline === item" class="text-[8px] text-amber-500/80">●</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Generate Reading Card section -->
        <div class="border-t border-[#2a2927] pt-4 mt-4 space-y-3">
          <p class="text-[8.5px] leading-relaxed text-[#7c766b] font-serif italic text-center">
            "Annotations compose the secret bridges between generations of thinking."
          </p>
          <button 
            @click="generateReadingCard"
            class="w-full py-2.5 rounded-sm bg-[#1e1d1b] border border-[#3e3c38] text-[#dfd5c6] font-mono text-[9px] tracking-widest uppercase font-bold hover:bg-[#282725] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <svg class="w-3.5 h-3.5 text-amber-500/85" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Generate reading card</span>
          </button>
        </div>
      </aside>

      <!-- MAIN NOTES SPACE (4 Template Cards + Custom slot) -->
      <main class="flex-1 h-full p-6 flex flex-col overflow-y-auto" style="scrollbar-width: thin;">
        <div class="max-w-4xl mx-auto w-full space-y-6 pb-24">
          
          <!-- Selected Book Context Header -->
          <div v-if="selectedBook" class="flex flex-col md:flex-row justify-between items-start md:items-center p-5 rounded-sm border border-[#2d2d2a] bg-[#141414]/90 gap-4 shadow-sm relative overflow-hidden">
            <!-- Decorative backdrop line -->
            <div class="absolute left-0 top-0 bottom-0 w-1" :style="{ backgroundColor: selectedBook.coverColor }"></div>
            
            <div class="flex gap-4 items-center pl-2">
              <div 
                class="w-10 h-14 border border-[#2d2d28] rounded-xs shrink-0 flex flex-col justify-end p-1.5 shadow-md"
                :style="{ backgroundColor: selectedBook.coverColor || '#1c1b18' }"
              >
                <div class="text-[7px] font-bold uppercase truncate text-white/90 text-center">{{ selectedBook.title.slice(0, 4) }}</div>
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <h2 class="text-base font-serif font-extrabold text-[#dfd5c6] uppercase tracking-wide">
                    {{ selectedBook.title }}
                  </h2>
                  <span class="text-[8px] font-mono bg-[#1d1d1b] text-[#8c857b] px-1.5 py-0.5 border border-[#2a2a28] rounded-xs uppercase">
                    {{ selectedBook.country || 'TERRITORY UNAV.' }}
                  </span>
                </div>
                <p class="text-[10px] text-[#8c857b] mt-1 tracking-wider">
                  Author: <span class="text-[#cfc8bc] font-bold">{{ selectedBook.author }}</span> | Publication: <span class="font-mono text-[#cfc8bc]">{{ selectedBook.year || 'Unknown' }}</span>
                </p>
              </div>
            </div>

            <!-- Reading Date & Anniversary configurations inside layout -->
            <div class="flex flex-wrap items-center gap-4 bg-[#1b1a18] p-3 rounded-xs border border-[#2c2c2a] text-[9px] text-[#8c857b]">
              <div class="flex items-center gap-1.5">
                <span>📅 Reading Date:</span>
                <input 
                  type="date" 
                  v-model="readingDate"
                  class="bg-[#121211] border border-[#2a2a29] text-[#dfd5c6] px-2 py-1 rounded-xs font-mono text-[9px] outline-none focus:border-[#474441]"
                />
              </div>
              <div class="flex items-center gap-2">
                <button 
                  @click="reminderActive = !reminderActive"
                  class="flex items-center gap-1 cursor-pointer select-none font-bold text-[9px]"
                  :class="reminderActive ? 'text-amber-400' : 'text-slate-500'"
                >
                  <span class="text-xs">{{ reminderActive ? '🔔' : '🔕' }}</span>
                  <span>{{ reminderActive ? 'ANNIVERSARY REMINDER OPEN' : 'REMINDER DISABLED' }}</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Alert banner inside workspace -->
          <div v-if="successMsg" class="flex items-center justify-between p-3.5 rounded-sm border border-[#5c5039]/40 bg-[#1d1b17] text-amber-300 text-[10px] font-mono tracking-wider">
            <div class="flex items-center gap-2">
              <span class="animate-pulse">✨</span>
              <span>{{ successMsg }}</span>
            </div>
            <button @click="successMsg = ''" class="text-[#8c857b] hover:text-[#dfd5c6]">✕</button>
          </div>

          <!-- TEMPLATE GRID -->
          <div class="space-y-4">
            <div class="flex items-center justify-between border-b border-[#2d2c2a] pb-2">
              <h3 class="text-xs font-mono font-bold uppercase text-[#dfd5c6] tracking-widest flex items-center gap-1.5">
                <span>⚡ COGNITIVE FIELD TEMPLATES</span>
                <span class="text-[9px] text-[#8c857b] font-normal font-serif normal-case">(Click Use to craft notes)</span>
              </h3>
              <span class="text-[9.5px] font-mono text-[#8c857b]">Index: My Notes</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Card 1: Reading Context -->
              <div class="flex flex-col justify-between p-5 rounded-sm border bg-[#141414]/90 shadow-sm transition-all duration-300" :class="activePromptKey === 'readingContext' ? 'border-[#dfd5c6] bg-[#1a1917]' : 'border-[#2d2c2a]'">
                <div class="space-y-2">
                  <div class="flex justify-between items-center">
                    <span class="text-[8px] font-mono text-amber-500/80 tracking-widest uppercase">PROMPT #01</span>
                    <span class="text-[8px] font-mono text-[#8c857b]">TEMPORAL ENVIRONMENT</span>
                  </div>
                  <h4 class="font-serif font-bold text-xs text-[#dfd5c6] uppercase">Reading Context / 阅读情境</h4>
                  <p class="text-[9.5px] text-[#8c857b] leading-relaxed italic">
                    Where were you? Describe the space, lights, rainfall state, and mental landscape when you opened this book.
                  </p>
                  <!-- Answer preview -->
                  <div class="mt-3 p-3 bg-[#111] rounded-xs border border-[#232321] min-h-[50px]">
                    <p class="text-[10px] leading-relaxed text-[#cfc8bc] whitespace-pre-wrap font-serif">
                      {{ answers.readingContext || 'No annotations created yet. Click Use Template below to begin writing...' }}
                    </p>
                  </div>
                </div>
                <div class="mt-4 pt-3 border-t border-[#20201f] flex justify-end">
                  <button @click="activateEditor('readingContext')" class="px-3 py-1.5 text-[8.5px] font-mono tracking-wider font-bold uppercase border border-[#3e3c38] text-[#dfd5c6] hover:bg-[#201e1d] rounded-xs cursor-pointer">
                    Use Template
                  </button>
                </div>
              </div>

              <!-- Card 2: Core Takeaways -->
              <div class="flex flex-col justify-between p-5 rounded-sm border bg-[#141414]/90 shadow-sm transition-all duration-300" :class="activePromptKey === 'coreTakeaways' ? 'border-[#dfd5c6] bg-[#1a1917]' : 'border-[#2d2c2a]'">
                <div class="space-y-2">
                  <div class="flex justify-between items-center">
                    <span class="text-[8px] font-mono text-amber-500/80 tracking-widest uppercase">PROMPT #02</span>
                    <span class="text-[8px] font-mono text-[#8c857b]">IDEA ESSENCE</span>
                  </div>
                  <h4 class="font-serif font-bold text-xs text-[#dfd5c6] uppercase">Core Takeaways / 核心要点</h4>
                  <p class="text-[9.5px] text-[#8c857b] leading-relaxed italic">
                    What primary thesis or existential shock did this classical work inject into your current consciousness?
                  </p>
                  <!-- Answer preview -->
                  <div class="mt-3 p-3 bg-[#111] rounded-xs border border-[#232321] min-h-[50px]">
                    <p class="text-[10px] leading-relaxed text-[#cfc8bc] whitespace-pre-wrap font-serif">
                      {{ answers.coreTakeaways || 'No annotations created yet. Click Use Template below to begin writing...' }}
                    </p>
                  </div>
                </div>
                <div class="mt-4 pt-3 border-t border-[#20201f] flex justify-end">
                  <button @click="activateEditor('coreTakeaways')" class="px-3 py-1.5 text-[8.5px] font-mono tracking-wider font-bold uppercase border border-[#3e3c38] text-[#dfd5c6] hover:bg-[#201e1d] rounded-xs cursor-pointer">
                    Use Template
                  </button>
                </div>
              </div>

              <!-- Card 3: Connections & Associations -->
              <div class="flex flex-col justify-between p-5 rounded-sm border bg-[#141414]/90 shadow-sm transition-all duration-300" :class="activePromptKey === 'connections' ? 'border-[#dfd5c6] bg-[#1a1917]' : 'border-[#2d2c2a]'">
                <div class="space-y-2">
                  <div class="flex justify-between items-center">
                    <span class="text-[8px] font-mono text-amber-500/80 tracking-widest uppercase">PROMPT #03</span>
                    <span class="text-[8px] font-mono text-[#8c857b]">SPATIAL RESONANCE</span>
                  </div>
                  <h4 class="font-serif font-bold text-xs text-[#dfd5c6] uppercase">Connections & Resonances / 联想与共鸣</h4>
                  <p class="text-[9.5px] text-[#8c857b] leading-relaxed italic">
                    Link these concepts with another author in your library, a historic paradigm, or personal memory vectors.
                  </p>
                  <!-- Answer preview -->
                  <div class="mt-3 p-3 bg-[#111] rounded-xs border border-[#232321] min-h-[50px]">
                    <p class="text-[10px] leading-relaxed text-[#cfc8bc] whitespace-pre-wrap font-serif">
                      {{ answers.connections || 'No annotations created yet. Click Use Template below to begin writing...' }}
                    </p>
                  </div>
                </div>
                <div class="mt-4 pt-3 border-t border-[#20201f] flex justify-end">
                  <button @click="activateEditor('connections')" class="px-3 py-1.5 text-[8.5px] font-mono tracking-wider font-bold uppercase border border-[#3e3c38] text-[#dfd5c6] hover:bg-[#201e1d] rounded-xs cursor-pointer">
                    Use Template
                  </button>
                </div>
              </div>

              <!-- Card 4: Actions & Applications -->
              <div class="flex flex-col justify-between p-5 rounded-sm border bg-[#141414]/90 shadow-sm transition-all duration-300" :class="activePromptKey === 'actions' ? 'border-[#dfd5c6] bg-[#1a1917]' : 'border-[#2d2c2a]'">
                <div class="space-y-2">
                  <div class="flex justify-between items-center">
                    <span class="text-[8px] font-mono text-amber-500/80 tracking-widest uppercase">PROMPT #04</span>
                    <span class="text-[8px] font-mono text-[#8c857b]">BEHAVIOR INTEGRATION</span>
                  </div>
                  <h4 class="font-serif font-bold text-xs text-[#dfd5c6] uppercase">Actions & Applications / 实践与应用</h4>
                  <p class="text-[9.5px] text-[#8c857b] leading-relaxed italic">
                    How will you modify your active decisions, aesthetic choices, or mental practices based on this reading?
                  </p>
                  <!-- Answer preview -->
                  <div class="mt-3 p-3 bg-[#111] rounded-xs border border-[#232321] min-h-[50px]">
                    <p class="text-[10px] leading-relaxed text-[#cfc8bc] whitespace-pre-wrap font-serif">
                      {{ answers.actions || 'No annotations created yet. Click Use Template below to begin writing...' }}
                    </p>
                  </div>
                </div>
                <div class="mt-4 pt-3 border-t border-[#20201f] flex justify-end">
                  <button @click="activateEditor('actions')" class="px-3 py-1.5 text-[8.5px] font-mono tracking-wider font-bold uppercase border border-[#3e3c38] text-[#dfd5c6] hover:bg-[#201e1d] rounded-xs cursor-pointer">
                    Use Template
                  </button>
                </div>
              </div>

              <!-- Custom Template Slot Option -->
              <div class="flex flex-col justify-between p-5 rounded-sm border bg-[#141414]/90 md:col-span-2 border-dashed border-[#3e3c38]/60 shadow-inner">
                <div class="space-y-2">
                  <div class="flex justify-between items-center">
                    <span class="text-[8px] font-mono text-cyan-400 tracking-widest uppercase">FREEFORM MATRIX #05</span>
                    <span class="text-[8px] font-mono text-[#8c857b]">UNBOUNDED MATRIX FLOW</span>
                  </div>
                  <h4 class="font-serif font-bold text-xs text-[#dfd5c6] uppercase">Custom Field Notes / 自定义思绪空白</h4>
                  <p class="text-[9.5px] text-[#8c857b] leading-relaxed italic">
                    Any tangential coordinates, drawings description, sudden poetic flow during silence, or standalone citations.
                  </p>
                  <!-- Answer preview -->
                  <div class="mt-3 p-3 bg-[#111] rounded-xs border border-[#232321] min-h-[50px]">
                    <p class="text-[10px] leading-relaxed text-[#cfc8bc] whitespace-pre-wrap font-serif">
                      {{ answers.custom || 'No freeform matrix annotations created. Click Use template below to input...' }}
                    </p>
                  </div>
                </div>
                <div class="mt-4 pt-3 border-t border-[#20201f] flex justify-end">
                  <button @click="activateEditor('custom')" class="px-3 py-1.5 text-[8.5px] font-mono tracking-wider font-bold uppercase border border-dashed border-[#3e3c38] text-[#dfd5c6] hover:bg-[#1f1e1c] rounded-xs cursor-pointer">
                    Use Custom Slot
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- DYNAMIC COLLAPSED USE TEMPLATE EDITOR INPUT DRAWER BOTTOM PANEL -->
          <transition name="slide-up">
            <div 
              v-if="activePromptKey" 
              class="border border-[#dfd5c6]/30 bg-[#171614] rounded-sm p-5 shadow-2xl space-y-4 relative"
            >
              <!-- Highlight indicator -->
              <div class="absolute left-0 top-0 right-0 h-[2px] bg-gradient-to-r from-amber-500/80 to-[#dfd5c6]"></div>

              <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 pb-2 border-b border-[#2d2c2a]">
                <div>
                  <span class="text-[8px] font-mono uppercase text-amber-400 tracking-widest">Active Workspace Layer</span>
                  <h4 class="text-sm font-serif font-extrabold text-[#dfd5c6] uppercase">
                    Editing Prompt: {{ getPromptTitle(activePromptKey) }}
                  </h4>
                </div>
                <span class="text-[8px] font-mono text-[#8c857b] tracking-wider">ANNIVERSARY ARCHIVE SYNCHRONIZATION</span>
              </div>

              <!-- Input text box -->
              <div class="space-y-1.5">
                <label class="block text-[8px] font-mono uppercase text-[#8c857b] tracking-widest">Construct thoughts below:</label>
                <textarea 
                  rows="5"
                  v-model="editorText"
                  placeholder="Record your raw reflections, thoughts, questions, or marginal citations here..."
                  class="w-full bg-[#111] border border-[#2d2d2a] hover:border-[#3e3c35] focus:border-[#dfd5c6] rounded-xs p-3 text-xs text-[#cfc8bc] leading-relaxed font-serif outline-none transition-all resize-none"
                  style="scrollbar-width: thin;"
                  ref="textareaRef"
                ></textarea>
              </div>

              <!-- Control button action sequences -->
              <div class="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 pt-2">
                <button 
                  @click="backToPrompts"
                  class="px-4 py-2 bg-transparent text-[#8c857b] hover:text-[#dfd5c6] font-mono text-[9px] tracking-widest uppercase font-bold border border-transparent rounded-xs hover:bg-[#201e1d] transition-all cursor-pointer"
                >
                  ✕ Back to Prompts
                </button>

                <div class="flex flex-col sm:flex-row gap-2">
                  <button 
                    @click="saveCurrentAnswer"
                    class="px-4 py-2 bg-[#201f1a] border border-[#3e3c38] text-[#dfd5c6] hover:bg-[#2d2a25] font-mono text-[9px] tracking-widest uppercase font-bold rounded-xs transition-all cursor-pointer"
                  >
                    ✓ Save This Answer
                  </button>
                  <button 
                    @click="saveAllNotes"
                    class="px-5 py-2.5 bg-[#dfd5c6] border border-[#b2aa9e] text-[#191919] font-mono text-[9.5px] tracking-widest uppercase font-extrabold rounded-xs hover:bg-[#cfc8bc] active:scale-95 transition-all cursor-pointer shadow-md"
                  >
                    🚀 Save All Notes & Sync Pinia
                  </button>
                </div>
              </div>
            </div>
          </transition>

        </div>
      </main>
    </div>

    <!-- HIGH-POLISHED VINTAGE READING CARD POPUP OVERLAY -->
    <transition name="fade">
      <div v-show="showCardPopup" class="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="w-full max-w-md bg-[#131313] border border-[#dfd5c6]/45 p-6 rounded-xs relative shadow-[0_15px_50px_rgba(0,0,0,0.8)] space-y-6">
          
          <!-- Outer deck styling elements -->
          <div class="absolute inset-[3px] border border-[#2d2c2a] pointer-events-none z-0"></div>

          <div class="relative z-10 text-center space-y-1">
            <span class="text-[8px] font-mono text-amber-500 tracking-[0.3em] uppercase">Marginalia Memorial Card</span>
            <div class="h-[1px] w-12 bg-amber-500/80 mx-auto mt-1"></div>
          </div>

          <!-- Card content to print -->
          <div class="relative z-10 border border-[#2e2d2a] p-5 rounded-xs bg-[#191919] space-y-4 text-left">
            <div class="flex justify-between items-start border-b border-[#2d2d2a] pb-3">
              <div>
                <span class="text-[7.5px] font-mono text-[#8c857b]">BOOK RETREAT TARGET</span>
                <h3 class="font-serif font-extrabold text-[#dfd5c6] leading-snug uppercase text-sm mt-0.5">
                  {{ selectedBook ? selectedBook.title : 'NO ARCHIVE LOADED' }}
                </h3>
                <p class="text-[9px] text-[#8c857b] font-mono mt-0.5">{{ selectedBook ? selectedBook.author : 'NA' }}</p>
              </div>
              <span class="text-[8px] font-mono text-[#8c857b] border border-[#2a2927] px-1 bg-[#121212]">{{ readingDate ? readingDate.slice(0, 4) : 'YEAR' }}</span>
            </div>

            <!-- Reading reflections layout preview snippet -->
            <div class="space-y-2.5">
              <div v-if="answers.readingContext">
                <span class="block text-[7.5px] font-mono text-[#8c857b] tracking-wider uppercase">Reading Context / 境</span>
                <p class="text-[9.5px] font-serif text-[#cfc8bc] italic leading-normal pl-2 border-l border-amber-500/30">
                  {{ answers.readingContext.length > 100 ? answers.readingContext.slice(0, 100) + '...' : answers.readingContext }}
                </p>
              </div>
              <div v-if="answers.coreTakeaways">
                <span class="block text-[7.5px] font-mono text-[#8c857b] tracking-wider uppercase">Core Takeaways / 髓</span>
                <p class="text-[9.5px] font-serif text-[#cfc8bc] italic leading-normal pl-2 border-l border-amber-500/30">
                  {{ answers.coreTakeaways.length > 100 ? answers.coreTakeaways.slice(0, 100) + '...' : answers.coreTakeaways }}
                </p>
              </div>
              <div v-if="!answers.readingContext && !answers.coreTakeaways" class="py-6 text-center">
                <p class="text-[9.5px] text-[#8c857b] font-serif italic">"Both space-time environments and cerebral core memories look like empty stardust. Fill any prompt card to mint notes."</p>
              </div>
            </div>

            <div class="border-t border-[#2d2d2a] pt-3 flex justify-between items-center text-[7.5px] font-mono text-[#6e6860]">
              <span>SPATIAL REALM: {{ selectedBook ? selectedBook.country.toUpperCase() : 'COSMIC' }}</span>
              <span>STAMP COORD: {{ readingDate || 'UNMINTED' }}</span>
            </div>
          </div>

          <!-- Controls -->
          <div class="relative z-10 flex gap-2.5 pt-1">
            <button 
              @click="showCardPopup = false"
              class="flex-1 py-2 rounded-xs border border-[#3e3c38] hover:border-[#53514a] text-[#8c857b] hover:text-[#dfd5c6] text-[9px] font-mono uppercase tracking-widest transition cursor-pointer"
            >
              Close
            </button>
            <button 
              @click="printSuccessCard"
              class="flex-1 py-2 rounded-xs bg-[#dfd5c6] hover:bg-[#cfc8bc] text-[#191919] text-[9px] font-mono uppercase tracking-widest font-extrabold transition cursor-pointer"
            >
              Export Stamp
            </button>
          </div>

        </div>
      </div>
    </transition>

  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { useBookStore } from './book.js';

const bookStore = useBookStore();
const route = useRoute();

const selectedBookId = ref('scifi');
const activeOutline = ref('Notes');
const activePromptKey = ref(null);
const editorText = ref('');
const readingDate = ref('');
const reminderActive = ref(true);
const successMsg = ref('');
const showCardPopup = ref(false);
const textareaRef = ref(null);

// Fixed vertical navigation metrics matching graphic specifications
const outlineList = [
  'Overview',
  'Highlights',
  'Visual Notes',
  'Cultural Context',
  'Related Books',
  'Notes',
  'Actions'
];

// Inner Prompt categories answer keys mapping state
const answers = ref({
  readingContext: '',
  coreTakeaways: '',
  connections: '',
  actions: '',
  custom: ''
});

// Reactively grab books
const selectedBook = computed(() => {
  return bookStore.books.find(b => b.id === selectedBookId.value) || null;
});

// Load and parse book notes structure dynamically
function loadBookNotes() {
  const book = selectedBook.value;
  if (!book) return;

  readingDate.value = book.readingDate || '';
  reminderActive.value = book.reminderActive !== false;

  const rawNotes = book.thoughts || '';
  if (!rawNotes.trim()) {
    resetAnswers();
    return;
  }

  try {
    // If we have serialized answers inside book.thoughts JSON
    const parsed = JSON.parse(rawNotes);
    if (parsed && typeof parsed === 'object') {
      answers.value = {
        readingContext: parsed.readingContext || '',
        coreTakeaways: parsed.coreTakeaways || '',
        connections: parsed.connections || '',
        actions: parsed.actions || '',
        custom: parsed.custom || ''
      };
    } else {
      fallbackRawThoughts(rawNotes);
    }
  } catch (err) {
    // Falls back to direct pure string assignment for coreTakeaways
    fallbackRawThoughts(rawNotes);
  }
}

function fallbackRawThoughts(text) {
  resetAnswers();
  answers.value.coreTakeaways = text;
}

function resetAnswers() {
  answers.value = {
    readingContext: '',
    coreTakeaways: '',
    connections: '',
    actions: '',
    custom: ''
  };
}

// Watch trigger on book change matches state perfectly
watch(selectedBookId, () => {
  activePromptKey.value = null;
  loadBookNotes();
});

onMounted(() => {
  bookStore.initStore();
  
  // Resolve bookId query selection passed downstream via Router transitions
  if (route && route.query && route.query.bookId) {
    const queryId = route.query.bookId;
    const exists = bookStore.books.some(b => b.id === queryId);
    if (exists) {
      selectedBookId.value = queryId;
    }
  } else if (bookStore.books.length > 0) {
    selectedBookId.value = bookStore.books[0].id;
  }
  
  loadBookNotes();
});

// Prompt localized labels getter
function getPromptTitle(key) {
  const headings = {
    readingContext: 'Reading Context / 阅读情境',
    coreTakeaways: 'Core Takeaways / 核心要点',
    connections: 'Connections & Resonances / 联想与共鸣',
    actions: 'Actions & Applications / 实践与应用',
    custom: 'Custom Field Notes / 自定义思绪空白'
  };
  return headings[key] || 'General Note';
}

// Open templates workspace
function activateEditor(promptKey) {
  activePromptKey.value = promptKey;
  editorText.value = answers.value[promptKey] || '';
  
  // Focus text area after DOM expands render tree
  nextTick(() => {
    if (textareaRef.value) {
      textareaRef.value.focus();
    }
  });
}

function backToPrompts() {
  activePromptKey.value = null;
}

// Save singular prompt answer to reactive memory
function saveCurrentAnswer() {
  if (!activePromptKey.value) return;
  answers.value[activePromptKey.value] = editorText.value;
  activePromptKey.value = null;
  showTemporaryBanner('Answer cached! Remember to Save All & Sync for local storage persistence.');
}

// Full schema save callback
function saveAllNotes() {
  if (!selectedBookId.value) return;

  // Sync editor if open before full save commits
  if (activePromptKey.value) {
    answers.value[activePromptKey.value] = editorText.value;
    activePromptKey.value = null;
  }

  // Ensure default dates
  if (!readingDate.value) {
    const today = new Date();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    readingDate.value = `${today.getFullYear()}-${mm}-${dd}`;
  }

  // Serialize and commit
  const serialized = JSON.stringify(answers.value);
  bookStore.saveBookNotes(
    selectedBookId.value,
    readingDate.value,
    serialized,
    reminderActive.value
  );

  showSuccessBanner('Book annotations metadata fully synchronized with Marginalia memory tracks!');
}

function createNewNoteTrigger() {
  const result = confirm("Synthesize a custom prompt field to explore standalone notes?");
  if (result) {
    activePromptKey.value = 'custom';
    editorText.value = '';
    nextTick(() => {
      if (textareaRef.value) textareaRef.value.focus();
    });
  }
}

function generateReadingCard() {
  showCardPopup.value = true;
}

function printSuccessCard() {
  showCardPopup.value = false;
  showSuccessBanner('Reading memory stamp exported successfully into library relics!');
}

let bannerTimer = null;
function showSuccessBanner(msg) {
  successMsg.value = msg;
  if (bannerTimer) clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => {
    successMsg.value = '';
  }, 5000);
}

function showTemporaryBanner(msg) {
  successMsg.value = msg;
  setTimeout(() => {
    if (successMsg.value === msg) successMsg.value = '';
  }, 2500);
}
</script>

<style scoped>
/* Slider panel animation transitions */
.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from, .slide-up-leave-to {
  transform: translateY(20px);
  opacity: 0;
}

/* Translucence overlay animations */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease-in-out;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
