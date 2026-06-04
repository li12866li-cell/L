/**
 * Pinia Store - book.js (读书周年提醒与感悟存储管理)
 * 适用于 Vue3 + Vite + Pinia 项目
 */
import { defineStore } from 'pinia';

export const useBookStore = defineStore('book', {
  state: () => ({
    // 基础书卷列表
    books: [
      {
        id: 'scifi',
        title: '星云信使',
        author: '埃尔温·克莱因',
        genre: 'scifi',
        coverColor: '#070f24',
        accentColor: '#4ea5e9',
        textColor: '#ffffff',
        country: '德国',
        year: '1610',
        tags: ['SCIFI', 'ASTRONOMY', 'COSMIC'],
        description: '伽利略记录的最初星空发现。对多重平行时空与太空原野留下了无可名状的敬畏。',
        readingDate: '',      // 格式：YYYY-MM-DD
        thoughts: '',         // 读后感悟
        reminderActive: true, // 开启开启提醒
        status: 'Reading'
      },
      {
        id: 'horror',
        title: '林中低语',
        author: '莫拉·格蕾',
        genre: 'horror',
        coverColor: '#170505',
        accentColor: '#dd5555',
        textColor: '#f5eeee',
        country: '挪威',
        year: '1888',
        tags: ['HORROR', 'MYSTICISM', 'NATURE'],
        description: '密林野外的幽暗呓语与寒冷山脉。在自然神学与悬疑心绪中漂流。',
        readingDate: '',
        thoughts: '',
        reminderActive: true,
        status: 'Finished'
      },
      {
        id: 'romance',
        title: '意犹未尽的信笺',
        author: '塞巴斯蒂安·罗希',
        genre: 'romance',
        coverColor: '#1e0c30',
        accentColor: '#aa55ff',
        textColor: '#eeddfc',
        country: '意大利',
        year: '1835',
        tags: ['ROMANCE', 'LETTERS', 'FANTASY'],
        description: '写在羊皮纸上的缠绵心思，重力在这一刻彻底消失。',
        readingDate: '',
        thoughts: '',
        reminderActive: true,
        status: 'To Read'
      },
      {
        id: 'rashomon',
        title: '罗生门',
        author: '芥川龙之介',
        genre: 'horror',
        coverColor: '#1a1212',
        accentColor: '#dca450',
        textColor: '#fdfbfa',
        country: '日本',
        year: '1915',
        tags: ['CLASSIC', 'PSYCHO', 'HUMANITY'],
        description: '骤雨罗生门下，对极端自私自利的人类本性作出了精细解密和博弈拷问。',
        readingDate: '',
        thoughts: '',
        reminderActive: true,
        status: 'Finished'
      }
    ]
  }),

  getters: {
    // 找出今日恰好是阅读纪念周年的书籍 (即月和日与今天完全相同，且开启了提醒)
    anniversaryBooks(state) {
      const today = new Date();
      const currentMonth = today.getMonth() + 1;
      const currentDay = today.getDate();

      return state.books.filter(book => {
        if (!book.readingDate || !book.reminderActive) return false;
        try {
          const rDate = new Date(book.readingDate);
          return (rDate.getMonth() + 1) === currentMonth && rDate.getDate() === currentDay;
        } catch (e) {
          return false;
        }
      });
    }
  },

  actions: {
    // 1. 初始化，从 localStorage 恢复存储的读书感悟与日期数据
    initStore() {
      const savedData = localStorage.getItem('vue_bookshelf_anniversary_notes');
      if (savedData) {
        try {
          const notesMap = JSON.parse(savedData);
          this.books = this.books.map(book => {
            if (notesMap[book.id]) {
              return {
                ...book,
                readingDate: notesMap[book.id].readingDate || '',
                thoughts: notesMap[book.id].thoughts || '',
                reminderActive: notesMap[book.id].reminderActive !== false,
                status: notesMap[book.id].status || book.status
              };
            }
            return book;
          });
        } catch (e) {
          console.error("加载感悟数据失败:", e);
        }
      } else {
        // demo 预演数据以方便周年提醒的在今日能够立刻触发弹窗
        const today = new Date();
        const yearCur = today.getFullYear();
        const monthCur = String(today.getMonth() + 1).padStart(2, '0');
        const dayCur = String(today.getDate()).padStart(2, '0');

        const demoData = {
          scifi: {
            readingDate: `${yearCur - 1}-${monthCur}-${dayCur}`, // 正好是一年前的今天
            thoughts: '一年前面对量子之深邃世界，留下了无可名状的震撼与敬畏。漂流瓶在银河尽头的余音，至今回荡。',
            reminderActive: true,
            status: 'Reading'
          }
        };
        this.books = this.books.map(book => {
          if (demoData[book.id]) {
            return {
              ...book,
              ...demoData[book.id]
            };
          }
          return book;
        });
        localStorage.setItem('vue_bookshelf_anniversary_notes', JSON.stringify(demoData));
      }
    },

    // 2. 保存/更新感悟及提醒参数
    saveBookNotes(bookId, readingDate, thoughts, reminderActive) {
      const bookIndex = this.books.findIndex(b => b.id === bookId);
      if (bookIndex !== -1) {
        // 更新 Pinia 状态
        this.books[bookIndex].readingDate = readingDate;
        this.books[bookIndex].thoughts = thoughts;
        this.books[bookIndex].reminderActive = reminderActive;

        // 保存至 localStorage 实现持久化
        this.syncToLocalStorage();
      }
    },

    // 3. 更新书籍阅读状态
    updateBookStatus(bookId, status) {
      const bookIndex = this.books.findIndex(b => b.id === bookId);
      if (bookIndex !== -1) {
        this.books[bookIndex].status = status;
        this.syncToLocalStorage();
      }
    },

    // 4. 关闭单本书的提醒
    disableReminder(bookId) {
      const bookIndex = this.books.findIndex(b => b.id === bookId);
      if (bookIndex !== -1) {
        this.books[bookIndex].reminderActive = false;
        this.syncToLocalStorage();
      }
    },

    // 同步到本地缓存
    syncToLocalStorage() {
      const notesMap = {};
      this.books.forEach(b => {
        notesMap[b.id] = {
          readingDate: b.readingDate,
          thoughts: b.thoughts,
          reminderActive: b.reminderActive,
          status: b.status
        };
      });
      localStorage.setItem('vue_bookshelf_anniversary_notes', JSON.stringify(notesMap));
    }
  }
});
