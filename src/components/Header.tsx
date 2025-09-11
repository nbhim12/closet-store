import styles from './Header.module.scss';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.brand}>
          <img
            src="https://storagefiles.clo-set.com/public/connect/common/connect-desktop-header-bi.svg"
            alt="CONNECT"
            width={160}
            height={26}
            loading="lazy"
          />
        </div>
      </div>
    </header>
  );
}
