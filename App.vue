<template>
  <div class="relative w-screen h-screen overflow-hidden bg-[#121212] text-[#e0dacb] font-mono select-none">
    <!-- Main Content -->
    <div class="w-full h-full relative z-10">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>

    <!-- 🎉 全局周年感悟强提醒强交互弹窗 -->
    <div
      v-if="showAnniversaryAlert && currentAnniversaryBook"
      class="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 font-mono"
    >
      <div class="max-w-md w-full p-6 rounded-xs border bg-[#171614] border-[#dfd5c6]/40 shadow-2xl relative space-y-5 text-[#e0dacb]">
        <!-- Absolute decorative line -->
        <div class="absolute inset-[3px] border border-[#2d2c2a] pointer-events-none z-0"></div>

        <!-- 装饰闪烁点 -->
        <div class="absolute -top-3 -right-3 p-2 bg-[#121212] border border-[#2c2a27] rounded-full z-10 text-amber-500 font-bold">
          ✨
        </div>

        <!-- 弹窗标题 -->
        <div class="relative z-10 flex justify-between items-center border-b border-[#2d2c2a] pb-3">
          <div>
            <h3 class="text-xs font-serif font-bold tracking-widest text-amber-400 uppercase flex items-center gap-1.5">
              📜 读书周年纪 · 星海回音
            </h3>
            <p class="text-[9px] text-[#8c857b] mt-1 uppercase tracking-wider">
              ANNIVERSARY OF LITERARY MEMORY
            </p>
          </div>
          <button
            @click="closeAnniversary"
            class="p-1 px-2 text-[9px] border border-[#2c2a27] hover:border-[#dfd5c6]/50 bg-[#121212]/50 hover:bg-[#121212] rounded-xs cursor-pointer text-[#8c857b] hover:text-[#dfd5c6]"
          >
            ✕
          </button>
        </div>

        <!-- 卡片实体区域 -->
        <div class="relative z-10 space-y-4">
          <div class="flex gap-4 p-3 rounded-xs bg-[#121212]/60 border border-[#2d2a27] items-center">
            <!-- 视觉封皮 -->
            <div
              class="w-10 h-14 rounded-xs shadow-md border border-[#2d2c2a] shrink-0 flex flex-col justify-between p-1.5 text-center"
              :style="{ backgroundColor: currentAnniversaryBook.coverColor || '#070f24' }"
            >
              <div class="text-[8px] font-bold text-white line-clamp-2 leading-tight">
                {{ currentAnniversaryBook.title }}
              </div>
              <div class="text-[6px] text-slate-400 truncate">
                {{ currentAnniversaryBook.author }}
              </div>
            </div>

            <!-- 元数据 -->
            <div class="min-w-0 flex-1">
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-xs text-[8px] font-bold font-mono tracking-wider text-amber-400 bg-amber-950/40 border border-amber-500/20">
                🏆 周年纪念
              </span>
              <h4 class="font-serif font-extrabold text-[#dfd5c6] text-xs mt-1.5 truncate">
                {{ currentAnniversaryBook.title }}
              </h4>
              <p class="text-[9px] text-[#8c857b] font-mono mt-0.5">
                阅读时间: {{ currentAnniversaryBook.readingDate }}
              </p>
            </div>
          </div>

          <!-- 沉淀下来的旧读后感 -->
          <div class="p-4 rounded-xs bg-[#121212]/20 border border-[#2d2c2a] relative">
            <span class="block text-[8px] font-mono tracking-widest text-[#8c857b] uppercase mb-2">
              您当时记下的心灵感悟：
            </span>
            <p v-if="currentAnniversaryBook.thoughts" class="text-[11px] text-[#cfc8bc] leading-relaxed font-serif italic">
              “{{ currentAnniversaryBook.thoughts }}”
            </p>
            <p v-else class="text-[11px] text-[#8c857b] leading-relaxed italic">
              当时只顾闭目沉吟，未在此处留存笔墨，今日点击回到笔记页可为其添写感悟。
            </p>
          </div>
        </div>

        <!-- 底部行为 -->
        <div class="relative z-10 flex flex-col gap-2 pt-3 border-t border-[#2d2c2a]">
          <div class="flex gap-2">
            <button
              @click="closeAnniversary"
              class="flex-1 py-1.5 rounded-xs font-bold font-mono text-[9px] tracking-widest uppercase cursor-pointer transition bg-[#dfd5c6] text-[#191919] hover:bg-[#cfc8bc] shadow-md border border-[#b2aa9e]"
            >
              携回忆继续空巡
            </button>
            <button
              @click="disableReminderForBook"
              class="px-3 py-1.5 rounded-xs border border-[#2c2a27] text-[9px] font-mono hover:bg-[#121212] cursor-pointer text-[#8c857b] hover:text-[#dfd5c6]"
            >
              不再提醒此书
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useBookStore } from './book.js';

const bookStore = useBookStore();

const showAnniversaryAlert = ref(false);

const matchingBooksAndAnniversaries = computed(() => {
  return bookStore.anniversaryBooks;
});

const currentAnniversaryBook = computed(() => {
  return matchingBooksAndAnniversaries.value[0] || null;
});

onMounted(() => {
  // 1. 初始化 store 数据以抓取缓存或默认周年数据
  bookStore.initStore();

  // 2. 挂载时，若检测到有同年同月同日的历史感悟，静默1.5秒后唤醒弹窗提醒
  if (matchingBooksAndAnniversaries.value.length > 0) {
    setTimeout(() => {
      showAnniversaryAlert.value = true;
    }, 1500);
  }
});

function closeAnniversary() {
  showAnniversaryAlert.value = false;
}

function disableReminderForBook() {
  if (currentAnniversaryBook.value) {
    bookStore.disableReminder(currentAnniversaryBook.value.id);
  }
  showAnniversaryAlert.value = false;
}
</script>

<style>
/* Transition animations */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease-in-out;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
