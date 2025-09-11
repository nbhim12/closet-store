import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import ContentCard from './ContentCard';
import SkeletonCard from './SkeletonCard';
import type { ContentItem } from '../types';
import type { RootState } from '../store';
import styles from './ContentList.module.scss';


const PAGE_SIZE = 12;
const LOAD_MORE_SIMULATED_MS = 450; // skeleton visible duration for "loading more"

export default function ContentList() {
  const { all: allContents, status, error } = useSelector((s: RootState) => s.contents);
  const [searchParams] = useSearchParams();
  
  const filtersFromUrl = useMemo(() => {
    return {
      paid: searchParams.get('paid') === 'true',
      free: searchParams.get('free') === 'true',
      viewOnly: searchParams.get('viewOnly') === 'true',
      q: searchParams.get('q') ?? '',
      sort: searchParams.get('sort') ?? 'name',
      page: parseInt(searchParams.get('page') ?? '1', 10),
    };
  }, [searchParams]);

  const [page, setPage] = useState<number>(filtersFromUrl.page || 1);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    setPage(filtersFromUrl.page || 1);
  }, [filtersFromUrl.page])

  useEffect(() => {
    if (page <= 1) {
      setIsLoadingMore(false);
      return;
    }
    setIsLoadingMore(true);
    const t = window.setTimeout(() => setIsLoadingMore(false), LOAD_MORE_SIMULATED_MS);
    return () => clearTimeout(t);
  }, [page]);



  const filtered = useMemo(() => {
    if (!Array.isArray(allContents)) return [] as ContentItem[];

    const q = (filtersFromUrl.q ?? '').trim().toLowerCase();
    const anyPriceFilter = filtersFromUrl.paid || filtersFromUrl.free || filtersFromUrl.viewOnly;

    const matchesPrice = (item: ContentItem) => {
      const isFree = item.pricingOption === 0
      const isViewOnly = item.pricingOption === 1
      const isPaid = item.pricingOption === 2

      if (!anyPriceFilter) return true;
      if (filtersFromUrl.paid && isPaid) return true;
      if (filtersFromUrl.free && isFree) return true;
      if (filtersFromUrl.viewOnly && isViewOnly) return true;
      return false;
    };

    return allContents.filter((item) => {
      const title = (item.title ?? '').toString().toLowerCase();
      const creator = (item.creator ?? '').toString().toLowerCase();

      const matchesQuery = q.length === 0 || title.includes(q) || creator.includes(q);

      return matchesQuery && matchesPrice(item);
    });
  }, [allContents, filtersFromUrl]);


    const sorted = useMemo(() => {
      const copy = filtered.slice();

      const sortKey = filtersFromUrl.sort ?? 'name';

      // Helper to extract numeric price (treat missing/null => 0)
      const getPrice = (item: ContentItem) => {
        const raw = (item.price  ?? null);
        const n = Number(raw);
        if (!Number.isFinite(n)) return 0;
        return n;
      };

      if (sortKey === 'price_desc') {
        copy.sort((a, b) => getPrice(b) - getPrice(a));
      } else if (sortKey === 'price_asc') {
        copy.sort((a, b) => getPrice(a) - getPrice(b));
      } else {
        // default: name ascending (case-insensitive)
        copy.sort((a, b) => {
          const aName = ((a.title ?? a.creator ?? '') as string).toLowerCase();
          const bName = ((b.title ?? b.creator ?? '') as string).toLowerCase();
          return aName.localeCompare(bName);
        });
      }

      return copy;
    }, [filtered, filtersFromUrl.sort]);

  // paginate from sorted results
  const shown = useMemo(() => sorted.slice(0, page * PAGE_SIZE), [sorted, page]);

  // items to show based on current page

  const canLoadMore = shown.length < filtered.length;

  // IntersectionObserver sentinel to load more

  const sentinelRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            // only trigger when we can load more and not currently loading
            if (entry.isIntersecting && canLoadMore && !isLoadingMore) {
              setPage((p) => p + 1);
            }
          });
        },
        { rootMargin: '300px' } // prefetch earlier for smoothness
      );

      if (node) observerRef.current.observe(node);
    },
    [canLoadMore, isLoadingMore]
  );

  if (status === 'loading') {
    const initialSkels = Array.from({ length: PAGE_SIZE }).map((_, i) => <SkeletonCard key={`skel-init-${i}`} />);
    return <section className={styles.contentSection}><div className={styles.grid}>{initialSkels}</div></section>;
  }

  if (status === 'failed') {
    return (
      <div className={styles.error}>
        Failed to load data{error ? `: ${error}` : ''}.
      </div>
    );
  }

  return (
    <section aria-live="polite">
      <div className={styles.grid}>
        {shown.map((item, idx) => (
          <ContentCard key={(item.id ?? idx).toString()} item={item} />
        ))}
        
        {/* While loading more, append placeholders equal to PAGE_SIZE (or remaining count) */}
        {isLoadingMore &&
          Array.from({ length: Math.min(PAGE_SIZE, Math.max(1, filtered.length - shown.length)) }).map((_, i) => (
            <SkeletonCard key={`skel-more-${i}`} />
          ))}
      </div>
      

      <div ref={sentinelRef} style={{ height: 1 }} />

      {!canLoadMore && filtered.length === 0 && (
        <div className={styles.endMsg}>
          <span>No Results Found</span>
          <span className={styles.endMsgSub}>Check the spelling, or try a different search term.</span>
        </div>
      )}
    </section>
  );
}
