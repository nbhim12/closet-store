import styles from './SkeletonCard.module.scss';

export default function SkeletonCard() {
  return (
    <article className={[styles.card, styles.skeleton].join(' ')} aria-hidden>
      <div className={styles.card_media}>
        <div className={[styles.skeleton_rect, styles.media_skel].join(' ')} />
      </div>
      <div className={styles.card_meta}>
        <div style={{ flex: 1 }}>
          <div className={[styles.skeleton_rect, styles.text_skel, styles.short].join(' ')} />
          <div style={{ height: 8 }} />
          <div className={[styles.skeleton_rect, styles.text_skel, styles.long].join(' ')}/>
        </div>
        <div style={{ width: 72 }}>
          <div className={[styles.skeleton_rect, styles.price_skel,].join(' ')} />
        </div>
      </div>
    </article>
  );
}
