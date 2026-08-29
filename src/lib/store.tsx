"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  AppNotification,
  Article,
  ArticleStatus,
  Category,
  Highlight,
  Publication,
  ReadingList,
  ResponseComment,
  User,
} from "@/types";

interface PersistedState {
  user: User | null;
  users: User[];
  articles: Article[];
  clapsByUser: Record<string, number>;
  clapTotals: Record<string, number>;
  bookmarks: string[];
  lists: ReadingList[];
  followingAuthors: string[];
  followingTopics: Category[];
  responses: ResponseComment[];
  highlights: Highlight[];
  notifications: AppNotification[];
  responseClaps: Record<string, number>;
  publications: Publication[];
  followingPublications: string[];
  mutedAuthors: string[];
  readingHistory: string[];
  followerCounts: Record<string, number>;
  followingCounts: Record<string, number>;
}

const emptyState: PersistedState = {
  user: null,
  users: [],
  articles: [],
  clapsByUser: {},
  clapTotals: {},
  bookmarks: [],
  lists: [],
  followingAuthors: [],
  followingTopics: [],
  responses: [],
  highlights: [],
  notifications: [],
  responseClaps: {},
  publications: [],
  followingPublications: [],
  mutedAuthors: [],
  readingHistory: [],
  followerCounts: {},
  followingCounts: {},
};

interface StoreValue extends PersistedState {
  ready: boolean;
  publishedArticles: Article[];
  allArticles: Article[];
  userArticles: Article[];
  signIn: (email: string, name?: string) => Promise<User>;
  signOut: () => Promise<void>;
  updateProfile: (patch: Partial<User>) => void;
  requireUser: () => User | null;
  clap: (articleId: string) => void;
  toggleBookmark: (articleId: string) => void;
  isBookmarked: (articleId: string) => boolean;
  toggleFollowAuthor: (authorId: string) => void;
  toggleFollowTopic: (topic: Category) => void;
  toggleFollowPublication: (publicationId: string) => void;
  muteAuthor: (authorId: string) => void;
  recordHistory: (articleId: string) => void;
  addResponse: (articleId: string, body: string) => void;
  clapResponse: (responseId: string) => void;
  addHighlight: (articleId: string, text: string, note?: string) => void;
  removeHighlight: (id: string) => void;
  createList: (name: string) => void;
  addToList: (listId: string, articleId: string) => void;
  markNotificationsRead: () => void;
  saveArticle: (input: {
    id?: string;
    title: string;
    subtitle: string;
    content: string;
    category: Category;
    tags: string;
    coverImage: string;
    membersOnly: boolean;
    status: ArticleStatus;
  }) => Promise<Article>;
  deleteArticle: (id: string) => void;
  getArticle: (slug: string) => Article | undefined;
  getAuthor: (id: string) => User | import("@/types").Author | undefined;
}

const StoreContext = createContext<StoreValue | null>(null);

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json() as Promise<T>;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(emptyState);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(async () => {
    const data = await api<PersistedState>("/api/bootstrap");
    setState(data);
    setReady(true);
  }, []);

  useEffect(() => {
    refresh().catch(() => setReady(true));
  }, [refresh]);

  const persist = useCallback((patch: Partial<PersistedState> | ((s: PersistedState) => PersistedState)) => {
    setState((s) => (typeof patch === "function" ? patch(s) : { ...s, ...patch }));
  }, []);

  const allArticles = state.articles;
  const userArticles = useMemo(
    () => allArticles.filter((a) => a.authorId === state.user?.id),
    [allArticles, state.user]
  );
  const publishedArticles = useMemo(
    () =>
      allArticles
        .filter((a) => a.status !== "draft")
        .sort(
          (a, b) =>
            new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        ),
    [allArticles]
  );

  const signIn = useCallback(
    async (email: string, name?: string) => {
      const { user } = await api<{ user: User }>("/api/auth/signin", {
        method: "POST",
        body: JSON.stringify({ email, name }),
      });
      await refresh();
      return user;
    },
    [refresh]
  );

  const signOut = useCallback(async () => {
    await api("/api/auth/signout", { method: "POST" });
    await refresh();
  }, [refresh]);

  const updateProfile = useCallback((patch: Partial<User>) => {
    persist((s) => {
      if (!s.user) return s;
      const user = { ...s.user, ...patch };
      return {
        ...s,
        user,
        users: s.users.map((u) => (u.id === user.id ? { ...u, ...patch } : u)),
      };
    });
    void api("/api/me", { method: "PATCH", body: JSON.stringify(patch) });
  }, [persist]);

  const clap = useCallback(
    (articleId: string) => {
      persist((s) => {
        if (!s.user) return s;
        const current = s.clapsByUser[articleId] ?? 0;
        if (current >= 50) return s;
        return {
          ...s,
          clapsByUser: { ...s.clapsByUser, [articleId]: current + 1 },
          clapTotals: {
            ...s.clapTotals,
            [articleId]: (s.clapTotals[articleId] ?? 0) + 1,
          },
        };
      });
      void api(`/api/articles/${articleId}/clap`, { method: "POST" });
    },
    [persist]
  );

  const toggleBookmark = useCallback(
    (articleId: string) => {
      persist((s) => {
        const has = s.bookmarks.includes(articleId);
        const bookmarks = has
          ? s.bookmarks.filter((id) => id !== articleId)
          : [...s.bookmarks, articleId];
        const lists = s.lists.map((list) =>
          list.name === "Reading list"
            ? {
                ...list,
                articleIds: has
                  ? list.articleIds.filter((id) => id !== articleId)
                  : [...list.articleIds.filter((id) => id !== articleId), articleId],
              }
            : list
        );
        return { ...s, bookmarks, lists };
      });
      void api(`/api/articles/${articleId}/bookmark`, { method: "POST" });
    },
    [persist]
  );

  const isBookmarked = useCallback(
    (articleId: string) => state.bookmarks.includes(articleId),
    [state.bookmarks]
  );

  const toggleFollowAuthor = useCallback(
    (authorId: string) => {
      persist((s) => {
        if (!s.user || s.user.id === authorId) return s;
        const following = s.followingAuthors.includes(authorId);
        return {
          ...s,
          followingAuthors: following
            ? s.followingAuthors.filter((id) => id !== authorId)
            : [...s.followingAuthors, authorId],
        };
      });
      void api(`/api/authors/${authorId}/follow`, { method: "POST" }).then(() => refresh());
    },
    [persist, refresh]
  );

  const toggleFollowTopic = useCallback(
    (topic: Category) => {
      persist((s) => ({
        ...s,
        followingTopics: s.followingTopics.includes(topic)
          ? s.followingTopics.filter((t) => t !== topic)
          : [...s.followingTopics, topic],
      }));
      void api(`/api/topics/${topic}/follow`, { method: "POST" });
    },
    [persist]
  );

  const toggleFollowPublication = useCallback(
    (publicationId: string) => {
      persist((s) => ({
        ...s,
        followingPublications: s.followingPublications.includes(publicationId)
          ? s.followingPublications.filter((id) => id !== publicationId)
          : [...s.followingPublications, publicationId],
      }));
      void api(`/api/publications/${publicationId}/follow`, { method: "POST" });
    },
    [persist]
  );

  const muteAuthor = useCallback(
    (authorId: string) => {
      persist((s) => ({
        ...s,
        mutedAuthors: s.mutedAuthors.includes(authorId)
          ? s.mutedAuthors.filter((id) => id !== authorId)
          : [...s.mutedAuthors, authorId],
      }));
      void api(`/api/authors/${authorId}/mute`, { method: "POST" });
    },
    [persist]
  );

  const recordHistory = useCallback((articleId: string) => {
    persist((s) => ({
      ...s,
      readingHistory: [articleId, ...s.readingHistory.filter((id) => id !== articleId)].slice(0, 50),
    }));
    void api("/api/history", { method: "POST", body: JSON.stringify({ articleId }) });
  }, [persist]);

  const addResponse = useCallback(
    (articleId: string, body: string) => {
      if (!body.trim()) return;
      void api<{ response: ResponseComment }>(`/api/articles/${articleId}/responses`, {
        method: "POST",
        body: JSON.stringify({ body }),
      }).then(({ response }) => {
        persist((s) => ({ ...s, responses: [response, ...s.responses] }));
      });
    },
    [persist]
  );

  const clapResponse = useCallback(
    (responseId: string) => {
      persist((s) => {
        if (!s.user || s.responseClaps[responseId]) return s;
        return {
          ...s,
          responseClaps: { ...s.responseClaps, [responseId]: 1 },
          responses: s.responses.map((r) =>
            r.id === responseId ? { ...r, claps: r.claps + 1 } : r
          ),
        };
      });
      void api(`/api/responses/${responseId}/clap`, { method: "POST" });
    },
    [persist]
  );

  const addHighlight = useCallback(
    (articleId: string, text: string, note = "") => {
      if (!text.trim()) return;
      void api<{ highlight: Highlight }>("/api/highlights", {
        method: "POST",
        body: JSON.stringify({ articleId, text, note }),
      }).then(({ highlight }) => {
        persist((s) => ({ ...s, highlights: [highlight, ...s.highlights] }));
      });
    },
    [persist]
  );

  const removeHighlight = useCallback(
    (id: string) => {
      persist((s) => ({ ...s, highlights: s.highlights.filter((h) => h.id !== id) }));
      void api(`/api/highlights/${id}`, { method: "DELETE" });
    },
    [persist]
  );

  const createList = useCallback(
    (name: string) => {
      void api<{ list: ReadingList }>("/api/lists", {
        method: "POST",
        body: JSON.stringify({ name }),
      }).then(({ list }) => {
        persist((s) => ({ ...s, lists: [...s.lists, list] }));
      });
    },
    [persist]
  );

  const addToList = useCallback(
    (listId: string, articleId: string) => {
      persist((s) => ({
        ...s,
        lists: s.lists.map((list) =>
          list.id === listId
            ? {
                ...list,
                articleIds: list.articleIds.includes(articleId)
                  ? list.articleIds.filter((id) => id !== articleId)
                  : [...list.articleIds, articleId],
              }
            : list
        ),
      }));
      void api(`/api/lists/${listId}/items`, {
        method: "POST",
        body: JSON.stringify({ articleId }),
      });
    },
    [persist]
  );

  const markNotificationsRead = useCallback(() => {
    persist((s) => ({
      ...s,
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    }));
    void api("/api/notifications/read", { method: "POST" });
  }, [persist]);

  const saveArticle = useCallback(
    async (input: {
      id?: string;
      title: string;
      subtitle: string;
      content: string;
      category: Category;
      tags: string;
      coverImage: string;
      membersOnly: boolean;
      status: ArticleStatus;
    }) => {
      const { article } = await api<{ article: Article }>("/api/articles", {
        method: "POST",
        body: JSON.stringify(input),
      });
      await refresh();
      return article;
    },
    [refresh]
  );

  const deleteArticle = useCallback(
    (id: string) => {
      persist((s) => ({ ...s, articles: s.articles.filter((a) => a.id !== id) }));
      void api(`/api/articles/${id}`, { method: "DELETE" });
    },
    [persist]
  );

  const getArticle = useCallback(
    (slug: string) => allArticles.find((a) => a.slug === slug),
    [allArticles]
  );

  const getAuthor = useCallback(
    (id: string) =>
      state.users.find((u) => u.id === id) ||
      (state.user?.id === id ? state.user : undefined),
    [state.user, state.users]
  );

  const value: StoreValue = {
    ...state,
    ready,
    publishedArticles,
    allArticles,
    userArticles,
    signIn,
    signOut,
    updateProfile,
    requireUser: () => state.user,
    clap,
    toggleBookmark,
    isBookmarked,
    toggleFollowAuthor,
    toggleFollowTopic,
    toggleFollowPublication,
    muteAuthor,
    recordHistory,
    addResponse,
    clapResponse,
    addHighlight,
    removeHighlight,
    createList,
    addToList,
    markNotificationsRead,
    saveArticle,
    deleteArticle,
    getArticle,
    getAuthor,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
