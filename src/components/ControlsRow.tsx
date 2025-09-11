import SearchBar from './SearchBar';
import Filters from './FilterPanel';
import styles from './ControlsRow.module.scss';

interface Props {
  visible: boolean;
}

export default function ControlsRow({ visible }: Props) {
  return (
    <div
      className={styles.controls_row_sticky}
      role="region"
      aria-label="Search and Filters"
      data-visible={visible ? '1' : '0'}
    >
      <div className={styles.controls_row_inner}>
        <div className={styles.controls_row_left}>
          <SearchBar />
        </div>
        <div className={styles.controls_row_right}>
          <Filters />
        </div>
      </div>
    </div>
  );
}
