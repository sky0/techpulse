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
  ReadingList,
  ResponseComment,
  User,
} from "@/types";
import { articles as seedArticles } from "@/data/articles";
import { authors } from "@/data/authors";
import { seedClaps, seedResponses } from "@/data/seed";
import { estimateReadingTime, slugify, textToHtml, uid } from "@/lib/utils";

const STORAGE_KEY = "techpulse-state-v1";

interface PersistedState {
  user: User | null;
  users: User[];
  userArticles: Article[];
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
}

const defaultState: PersistedState = {
  user: null,
  users: [],
  userArticles: [],
  clapsByUser: {},
  clapTotals: { ...seedClaps },
  bookmarks: [],
  lists: [
    {
      id: "reading-list",
      name: "Reading list",
      articleIds: [],
      createdAt: new Date().toISOString(),
    },
  ],
  followingAuthors: [],
  followingTopics: [],
  responses: seedResponses,
  highlights: [],
  notifications: [
    {
      id: "n-welcome",
      type: "publish",
      text: "Welcome to TechPulse. Follow writers and topics to personalize your feed.",
      href: "/explore",
      read: false,
      createdAt: new Date().toISOString(),
    },
  ],
  responseClaps: {},
};

function loadState(): PersistedState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...defaultState,
      ...parsed,
      clapTotals: { ...seedClaps, ...parsed.clapTotals },
      responses: parsed.responses?.length ? parsed.responses : seedResponses,
      lists: parsed.lists?.length ? parsed.lists : defaultState.lists,
    };
  } catch {
    return defaultState;
  }
}

interface StoreValue extends PersistedState {
  ready: boolean;
  publishedArticles: Article[];
  allArticles: Article[];
  signIn: (email: string, name?: string) => User;
  signOut: () => void;
  updateProfile: (patch: Partial<User>) => void;
  requireUser: () => User | null;
  clap: (articleId: string) => void;
  toggleBookmark: (articleId: string) => void;
  isBookmarked: (articleId: string) => boolean;
  toggleFollowAuthor: (authorId: string) => void;
  toggleFollowTopic: (topic: Category) => void;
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
  }) => Article;
  deleteArticle: (id: string) => void;
  getArticle: (slug: string) => Article | undefined;
  getAuthor: (id: string) => User | import("@/types").Author | undefined;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(defaultState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(loadState());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, ready]);

  const allArticles = useMemo(() => {
    const map = new Map<string, Article>();
    for (const a of seedArticles) map.set(a.id, a);
    for (const a of state.userArticles) map.set(a.id, a);
    return Array.from(map.values());
  }, [state.userArticles]);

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

  const persist = useCallback((patch: Partial<PersistedState> | ((s: PersistedState) => PersistedState)) => {
    setState((s) => (typeof patch === "function" ? patch(s) : { ...s, ...patch }));
  }, []);

  const notify = useCallback(
    (n: Omit<AppNotification, "id" | "read" | "createdAt">) => {
      persist((s) => ({
        ...s,
        notifications: [
          {
            ...n,
            id: uid("n"),
            read: false,
            createdAt: new Date().toISOString(),
          },
          ...s.notifications,
        ].slice(0, 40),
      }));
    },
    [persist]
  );

  const signIn = useCallback(
    (email: string, name?: string) => {
      const existing = state.users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );
      const staff = authors.find(
        (a) => a.name.toLowerCase() === (name || email).toLowerCase()
      );
      const user: User =
        existing ||
        (staff
          ? {
              ...staff,
              email: email.toLowerCase(),
            }
          : {
              id: uid("user"),
              name: name?.trim() || email.split("@")[0],
              email: email.toLowerCase(),
              bio: "Writer on TechPulse.",
              avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
                name || email
              )}`,
              role: "Member",
            });

      persist((s) => ({
        ...s,
        user,
        users: s.users.some((u) => u.id === user.id)
          ? s.users.map((u) => (u.id === user.id ? user : u))
          : [...s.users, user],
      }));
      return user;
    },
    [persist, state.users]
  );

  const signOut = useCallback(() => persist({ user: null }), [persist]);

  const updateProfile = useCallback(
    (patch: Partial<User>) => {
      persist((s) => {
        if (!s.user) return s;
        const user = { ...s.user, ...patch };
        return {
          ...s,
          user,
          users: s.users.map((u) => (u.id === user.id ? user : u)),
        };
      });
    },
    [persist]
  );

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
          list.id === "reading-list"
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
      if (state.user && !state.followingAuthors.includes(authorId)) {
        const author = authors.find((a) => a.id === authorId);
        notify({
          type: "follow",
          text: `You followed ${author?.name ?? "a writer"}. Their new stories will appear in Following.`,
          href: `/author/${authorId}`,
        });
      }
    },
    [notify, persist, state.followingAuthors, state.user]
  );

  const toggleFollowTopic = useCallback(
    (topic: Category) => {
      persist((s) => ({
        ...s,
        followingTopics: s.followingTopics.includes(topic)
          ? s.followingTopics.filter((t) => t !== topic)
          : [...s.followingTopics, topic],
      }));
    },
    [persist]
  );

  const addResponse = useCallback(
    (articleId: string, body: string) => {
      persist((s) => {
        if (!s.user || !body.trim()) return s;
        const comment: ResponseComment = {
          id: uid("r"),
          articleId,
          authorId: s.user.id,
          authorName: s.user.name,
          authorAvatar: s.user.avatar,
          body: body.trim(),
          createdAt: new Date().toISOString(),
          claps: 0,
        };
        return { ...s, responses: [...s.responses, comment] };
      });
    },
    [persist]
  );

  const clapResponse = useCallback(
    (responseId: string) => {
      persist((s) => {
        if (!s.user) return s;
        if (s.responseClaps[responseId]) return s;
        return {
          ...s,
          responseClaps: { ...s.responseClaps, [responseId]: 1 },
          responses: s.responses.map((r) =>
            r.id === responseId ? { ...r, claps: r.claps + 1 } : r
          ),
        };
      });
    },
    [persist]
  );

  const addHighlight = useCallback(
    (articleId: string, text: string, note = "") => {
      persist((s) => {
        if (!s.user || !text.trim()) return s;
        const h: Highlight = {
          id: uid("h"),
          articleId,
          text: text.trim(),
          note,
          createdAt: new Date().toISOString(),
        };
        return { ...s, highlights: [h, ...s.highlights] };
      });
    },
    [persist]
  );

  const removeHighlight = useCallback(
    (id: string) => {
      persist((s) => ({
        ...s,
        highlights: s.highlights.filter((h) => h.id !== id),
      }));
    },
    [persist]
  );

  const createList = useCallback(
    (name: string) => {
      persist((s) => ({
        ...s,
        lists: [
          ...s.lists,
          {
            id: uid("list"),
            name: name.trim() || "Untitled list",
            articleIds: [],
            createdAt: new Date().toISOString(),
          },
        ],
      }));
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
    },
    [persist]
  );

  const markNotificationsRead = useCallback(() => {
    persist((s) => ({
      ...s,
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, [persist]);

  const saveArticle = useCallback(
    (input: {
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
      if (!state.user) throw new Error("Sign in to write");
      const content = textToHtml(input.content);
      const excerpt =
        input.subtitle ||
        content.replace(/<[^>]+>/g, " ").trim().slice(0, 180);
      const existing = input.id
        ? state.userArticles.find((a) => a.id === input.id)
        : undefined;
      const article: Article = {
        id: existing?.id ?? uid("a"),
        slug: existing?.slug ?? `${slugify(input.title) || "untitled"}-${Date.now().toString(36)}`,
        title: input.title.trim() || "Untitled",
        subtitle: input.subtitle.trim(),
        excerpt,
        content,
        coverImage:
          input.coverImage.trim() ||
          "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=600&fit=crop",
        category: input.category,
        tags: input.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        authorId: state.user.id,
        publishedAt: existing?.publishedAt ?? new Date().toISOString(),
        readingTime: estimateReadingTime(content),
        status: input.status,
        membersOnly: input.membersOnly,
      };
      persist((s) => ({
        ...s,
        userArticles: s.userArticles.some((a) => a.id === article.id)
          ? s.userArticles.map((a) => (a.id === article.id ? article : a))
          : [...s.userArticles, article],
      }));
      if (input.status === "published") {
        notify({
          type: "publish",
          text: `Your story “${article.title}” is live.`,
          href: `/article/${article.slug}`,
        });
      }
      return article;
    },
    [notify, persist, state.user, state.userArticles]
  );

  const deleteArticle = useCallback(
    (id: string) => {
      persist((s) => ({
        ...s,
        userArticles: s.userArticles.filter((a) => a.id !== id),
      }));
    },
    [persist]
  );

  const getArticle = useCallback(
    (slug: string) => allArticles.find((a) => a.slug === slug),
    [allArticles]
  );

  const getAuthor = useCallback(
    (id: string) =>
      authors.find((a) => a.id === id) ||
      state.users.find((u) => u.id === id) ||
      (state.user?.id === id ? state.user : undefined),
    [state.user, state.users]
  );

  const value: StoreValue = {
    ...state,
    ready,
    publishedArticles,
    allArticles,
    signIn,
    signOut,
    updateProfile,
    requireUser: () => state.user,
    clap,
    toggleBookmark,
    isBookmarked,
    toggleFollowAuthor,
    toggleFollowTopic,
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
