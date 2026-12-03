import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const FALLBACK_KEY = "portfolio-content-fallback";

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [content, setContent] = useState(() => {
    try {
      const cached = localStorage.getItem(FALLBACK_KEY);
      return cached ? JSON.parse(cached) : {};
    } catch {
      return {};
    }
  });
  const [loading, setLoading] = useState(true);

  const fetchContent = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/content`);
      const docs = await res.json();
      if (Array.isArray(docs)) {
        const map = {};
        docs.forEach((d) => {
          map[d.key] = d.data;
        });
        setContent(map);
        localStorage.setItem(FALLBACK_KEY, JSON.stringify(map));
      }
    } catch {
      // backend down → cached data / static fallback use hogi
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  const saveSection = useCallback(async (key, data, token) => {
    const res = await fetch(`${API_URL}/content/${key}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.message || "Save failed");
    }
    const doc = await res.json();
    setContent((prev) => {
      const next = { ...prev, [key]: doc.data };
      localStorage.setItem(FALLBACK_KEY, JSON.stringify(next));
      return next;
    });
    return doc;
  }, []);

  return (
    <PortfolioContext.Provider
      value={{ content, loading, fetchContent, saveSection }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx)
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  return ctx;
}
