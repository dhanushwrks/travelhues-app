"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Check, PlayCircle, X } from "lucide-react";

import { BackLink } from "@/components/back-link";
import { CreatorCard, type CreatorCardData } from "@/components/creator-card";
import { Loader, PageLoader } from "@/components/loader";
import { apiBase } from "@/lib/api";
import { readCookie } from "@/lib/browser-session";
import { cachedClientGet } from "@/lib/client-fetch-cache";
import { countryFlag } from "@/lib/countries";

type Page = {
  page: number;
  hasMore: boolean;
  total: number;
  items: CreatorCardData[];
};

type Country = { code: string; name: string; flag?: string };

export function CreatorsScreen({
  countries,
  initialCountry = "",
  initialQuery = "",
}: {
  countries: Country[];
  initialCountry?: string;
  initialQuery?: string;
}) {
  const router = useRouter();
  const [q, setQ] = useState(initialQuery);
  const [debounced, setDebounced] = useState(initialQuery.trim());
  const [country, setCountry] = useState(initialCountry.trim().toUpperCase());
  const [introOnly, setIntroOnly] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [items, setItems] = useState<CreatorCardData[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const request = useRef(0);

  const countryLabel = (() => {
    if (!country) return "Anywhere";
    const match = countries.find((item) => item.code.toUpperCase() === country);
    if (!match) return country;
    const flag = match.flag || countryFlag(match.code);
    return flag ? `${flag} ${match.name}` : match.name;
  })();

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(q.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [q]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (debounced) params.set("q", debounced);
    if (country) params.set("country", country);
    const next = params.size ? `/creators?${params}` : "/creators";
    router.replace(next, { scroll: false });
  }, [debounced, country, router]);

  useEffect(() => {
    const id = ++request.current;
    setLoading(true);
    setError("");
    setItems([]);
    setHasMore(false);
    void fetchUntilVisible(1, id).then((result) => {
      if (id !== request.current || !result) return;
      setItems(result.items);
      setPage(result.page);
      setHasMore(result.hasMore);
      setTotal(result.total);
      setLoading(false);
    });
  }, [debounced, country, introOnly]);

  useEffect(() => {
    const node = sentinel.current;
    const root = scroller.current;
    if (!node || !root || !hasMore || loading || loadingMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        const id = ++request.current;
        setLoadingMore(true);
        void fetchUntilVisible(page + 1, id).then((result) => {
          if (id !== request.current || !result) return;
          setItems((current) => [...current, ...result.items]);
          setPage(result.page);
          setHasMore(result.hasMore);
          setTotal(result.total);
          setLoadingMore(false);
        });
      },
      { root, rootMargin: "240px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, loading, loadingMore, page, debounced, country, introOnly]);

  function filterIntro(list: CreatorCardData[]) {
    if (!introOnly) return list;
    return list.filter((item) => Boolean(item.introVideoUrl?.trim()));
  }

  async function fetchUntilVisible(startPage: number, id: number) {
    let next = startPage;
    let hasMorePages = true;
    let catalogTotal = 0;
    const collected: CreatorCardData[] = [];
    let sweeps = 0;

    while (hasMorePages && sweeps < 5) {
      sweeps += 1;
      const result = await loadPage(next);
      if (id !== request.current || !result) return null;
      catalogTotal = result.total;
      hasMorePages = result.hasMore;
      collected.push(...filterIntro(result.items));
      if (!introOnly || collected.length >= 4 || !hasMorePages) {
        return {
          items: collected,
          page: next,
          hasMore: hasMorePages,
          total: catalogTotal,
        };
      }
      next += 1;
    }

    return {
      items: collected,
      page: next,
      hasMore: hasMorePages,
      total: catalogTotal,
    };
  }

  function loadPage(next: number) {
    const params = new URLSearchParams({
      q: debounced,
      page: String(next),
      limit: "8",
    });
    if (country) params.set("country", country);
    const token = readCookie("th_access");
    const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
    const cacheKey = `creators:${params}`;
    return cachedClientGet(cacheKey, () =>
      fetch(`${apiBase}/creators?${params}`, {
        headers,
        cache: "no-store",
      })
        .then(async (response) => {
          if (!response.ok) throw new Error("Creators are not available yet");
          return (await response.json()) as Page;
        })
        .catch((caught: unknown) => {
          if (request.current) {
            setError(caught instanceof Error ? caught.message : "Creators are not available yet");
          }
          setLoading(false);
          setLoadingMore(false);
          return null;
        }),
    );
  }

  const activeFilters = (country ? 1 : 0) + (introOnly ? 1 : 0);

  return (
    <div ref={scroller} className="h-full overflow-y-auto pb-8">
      <header className="grid gap-4 px-5 pt-6">
        <div className="relative flex items-center justify-center">
          <BackLink href="/" label="Explore" className="absolute left-0" />
          <h1 className="font-display text-3xl">Creators</h1>
          {activeFilters > 0 ? (
            <button
              type="button"
              className="absolute right-0 text-sm font-medium text-primary"
              onClick={() => {
                setCountry("");
                setIntroOnly(false);
                setQ("");
                setDebounced("");
              }}
            >
              Clear
            </button>
          ) : null}
        </div>
        <label className="relative block text-sm">
          <span className="sr-only">Search creators</span>
          <input
            value={q}
            placeholder="Search by name"
            className="w-full rounded-full border border-border bg-background py-3 pr-12 pl-4 outline-none"
            onChange={(event) => setQ(event.target.value)}
          />
          {q ? (
            <button
              type="button"
              aria-label="Clear search"
              className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center rounded-full"
              onClick={() => setQ("")}
            >
              <X className="size-4" />
            </button>
          ) : null}
        </label>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <FilterChip
            label={countryLabel}
            selected={Boolean(country)}
            onClick={() => setCountryOpen(true)}
            chevron
          />
          <FilterChip
            label="Intro video"
            selected={introOnly}
            icon={<PlayCircle className="size-4" aria-hidden />}
            onClick={() => setIntroOnly((current) => !current)}
          />
        </div>
      </header>

      {loading && items.length === 0 ? null : (
        <p className="px-5 pt-5 text-sm text-muted-foreground">
          {introOnly
            ? `${items.length}${hasMore ? "+" : ""} with intro video`
            : `${total} ${total === 1 ? "creator" : "creators"}`}
        </p>
      )}
      {error ? <p className="px-5 pt-2 text-sm text-primary">{error}</p> : null}
      {loading && items.length === 0 ? <PageLoader label="Loading creators" /> : null}
      <ul className="mt-3 grid gap-4 px-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((creator) => (
          <li key={creator.username}>
            <CreatorCard creator={creator} detailed />
          </li>
        ))}
      </ul>
      {!loading && items.length === 0 && !error ? (
        <p className="px-5 pt-6 text-sm text-muted-foreground">
          {debounced || country || introOnly
            ? "No creators match those filters."
            : "No creators yet."}
        </p>
      ) : null}
      {loadingMore ? (
        <div className="grid place-items-center px-5 py-8 text-sm text-muted-foreground">
          <Loader label="Loading more" className="size-5 text-primary" />
        </div>
      ) : (
        <div ref={sentinel} className="h-8" />
      )}

      {countryOpen ? (
        <CountryModal
          countries={countries}
          value={country}
          onClose={() => setCountryOpen(false)}
          onPick={(code) => {
            setCountry(code);
            setCountryOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}

function FilterChip({
  label,
  selected,
  onClick,
  chevron = false,
  icon,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  chevron?: boolean;
  icon?: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2.5 text-sm font-medium transition-colors ${
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-foreground"
      }`}
      onClick={onClick}
    >
      {icon}
      <span className="max-w-40 truncate">{label}</span>
      {chevron ? <span aria-hidden className="text-xs opacity-80">▾</span> : null}
      {!chevron && selected ? <Check className="size-3.5" aria-hidden /> : null}
    </button>
  );
}

function CountryModal({
  countries,
  value,
  onClose,
  onPick,
}: {
  countries: Country[];
  value: string;
  onClose: () => void;
  onPick: (code: string) => void;
}) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const matches = needle
    ? countries.filter((item) => item.name.toLowerCase().includes(needle))
    : countries;

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 grid items-end bg-foreground/40 sm:items-center sm:justify-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filter by country"
        className="grid max-h-[min(32rem,85vh)] w-full grid-rows-[auto_auto_minmax(0,1fr)] gap-3 rounded-t-3xl bg-card p-5 sm:max-w-md sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl">Country</h2>
          <button
            type="button"
            aria-label="Close"
            className="grid size-10 place-items-center rounded-full"
            onClick={onClose}
          >
            <X className="size-5" />
          </button>
        </div>
        <input
          autoFocus
          value={query}
          placeholder="Search countries"
          className="rounded-full border border-border bg-background px-4 py-3 text-sm outline-none"
          onChange={(event) => setQuery(event.target.value)}
        />
        <ul className="overflow-y-auto">
          <li>
            <button
              type="button"
              aria-pressed={!value}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${
                !value ? "bg-primary/10 text-primary" : ""
              }`}
              onClick={() => onPick("")}
            >
              <span aria-hidden>🌍</span>
              All countries
            </button>
          </li>
          {matches.length === 0 ? (
            <li className="px-3 py-2.5 text-sm text-muted-foreground">No matches</li>
          ) : (
            matches.map((item) => {
              const active = item.code.toUpperCase() === value;
              return (
                <li key={item.code}>
                  <button
                    type="button"
                    aria-pressed={active}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${
                      active ? "bg-primary/10 text-primary" : ""
                    }`}
                    onClick={() => onPick(item.code.toUpperCase())}
                  >
                    <span aria-hidden>{item.flag || countryFlag(item.code)}</span>
                    {item.name}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
