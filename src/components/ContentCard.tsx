import type { ContentItem } from '../types';
import styles from './ContentCard.module.scss';


function getPriceDisplay(item: ContentItem) {
  const priceVal = (() => {
    return (item.price !== undefined && item.price !== null) ? `$${item.price?.toFixed(2)}` : '-';
  })();

  switch (item.pricingOption) {
    case 0:
      return 'FREE';
    case 1:
      return 'View Only';
    case 2:
      return  priceVal;
    default:
      return '-';
  }
}

export default function ContentCard({ item }: { item: ContentItem }) {
  const title = item.title ?? 'Untitled';
  const creator = item.creator ?? 'Unknown';
  const image = item.imagePath ?? '';

  return (
    <article className={styles.card}>
      <div className={styles.card_media}>
        {image ? (
          <img src={image} alt={String(title)} onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.png'; }} />
        ) : (
          <div className={styles.card_placeholder} />
        )}
      </div>
      <div className={styles.card_meta}>
        <div className={styles.card_meta_left}>
          <div className={styles.card_meta_title}>{title}</div>
          <div className={styles.card_meta_user}>{creator}</div>
        </div>
        <div className={styles.card_meta_price}>{getPriceDisplay(item)}</div>
      </div>
    </article>
  );
}
