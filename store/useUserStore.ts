import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FavoriteItem {
  bookId: string;
  bookName: string;
  cover: string;
  score: number;
}

export interface HistoryItem {
  bookId: string;
  bookName: string;
  cover: string;
  chapterId: string;
  chapterName: string;
  timestamp: number;
  duration: number;
  updatedAt: number;
}

interface UserState {
  favorites: FavoriteItem[];
  history: HistoryItem[];
  
  addToFavorites: (item: FavoriteItem) => void;
  removeFromFavorites: (bookId: string) => void;
  addToHistory: (item: Omit<HistoryItem, 'updatedAt'>) => void;
  getHistoryItem: (bookId: string) => HistoryItem | undefined;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      favorites: [],
      history: [],
      
      addToFavorites: (item) => {
        const { favorites } = get();
        if (!favorites.find((f) => f.bookId === item.bookId)) {
          set({ favorites: [...favorites, item] });
        }
      },
      
      removeFromFavorites: (bookId) => {
        set({ favorites: get().favorites.filter((f) => f.bookId !== bookId) });
      },
      
      addToHistory: (item) => {
        const { history } = get();
        // Remove existing entry for this book to avoid duplicates and push new one to top
        const filtered = history.filter(h => h.bookId !== item.bookId);
        
        const newItem: HistoryItem = {
          ...item,
          updatedAt: Date.now()
        };
        
        set({ history: [newItem, ...filtered] });
      },
      
      getHistoryItem: (bookId) => {
        return get().history.find(h => h.bookId === bookId);
      }
    }),
    {
      name: 'user-storage',
    }
  )
);

export default useUserStore;
