import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Checkbox from './Checkbox';
import styles from './FilterPanel.module.scss';

type PriceKey = 'paid' | 'free' | 'viewOnly';

export default function Filters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const paidParam = useMemo(() => searchParams.get('paid') === 'true', [searchParams]);
  const freeParam = useMemo(() => searchParams.get('free') === 'true', [searchParams]);
  const viewOnlyParam = useMemo(() => searchParams.get('viewOnly') === 'true', [searchParams]);
  const qParam = useMemo(() => searchParams.get('q') ?? '', [searchParams]);
  const sortParam = useMemo(() => searchParams.get('sort') ?? 'name', [searchParams]);

  const [filters, setFilters] = useState({ paid: paidParam, free: freeParam, viewOnly: viewOnlyParam });
  const [sort, setSort] = useState<string>(sortParam);


  useEffect(()=> {
    setSort(sortParam);
  }, [sortParam])

  useEffect(() => {
    setFilters({ paid: paidParam, free: freeParam, viewOnly: viewOnlyParam });
  }, [paidParam, freeParam, viewOnlyParam]);
  
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.paid) params.set('paid', 'true');
    if (filters.free) params.set('free', 'true');
    if (filters.viewOnly) params.set('viewOnly', 'true');
    if (qParam && qParam.trim().length > 0) params.set('q', qParam);
    if (sort && sort !== 'name') params.set('sort', sort);

    params.delete('page');

    setSearchParams(params, { replace: true });
  }, [filters, qParam, sort, setSearchParams]);

  function toggleFilter(key: PriceKey) {
    setFilters((p) => ({ ...p, [key]: !p[key] }));
  }

  function resetAll() {
    setFilters({ paid: false, free: false, viewOnly: false });
    setSearchParams({}, { replace: true });
    setSort('name');
  }

  return (
    <aside className={styles.filters_wrapper}>
      <div className={styles.filters_top}>
        <div className={styles.filters_actions}>
          <div className={styles.pricing_options}>
            <Checkbox label="Paid" checked={filters.paid} onChange={() => toggleFilter('paid')} />
            <Checkbox label="Free" checked={filters.free} onChange={() => toggleFilter('free')} />
            <Checkbox label="View Only" checked={filters.viewOnly} onChange={() => toggleFilter('viewOnly')} />
          </div>       
          <div className={styles.filters_controls}>
            <button type="button" className={styles.btn_ghost} onClick={resetAll}>Reset</button>
          </div>
        </div>
      </div>
      <div className={styles.sorting}>
        <label htmlFor="sortSelect" className={styles.sortLabel}>Sort by</label>
        <select
          id="sortSelect"
          className={styles.sortSelect}
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort content"
        >
          <option value="name">Item Name</option>
          <option value="price_desc">Higher Price</option>
          <option value="price_asc">Lower Price</option>
        </select>
      </div>
    </aside>
  );
}
