import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import Filters from '../components/FilterPanel';
import ContentList from '../components/ContentList';
import ControlsRow from '../components/ControlsRow';
import useScrollTrigger from '../hooks/useScrollTrigger';

export default function StorePage() {
  const showControlsRow = useScrollTrigger(220);
  return (
    <div className="page">
      <Header />
      <main className="store-main">
        <div className="store-top">
          <SearchBar />
        </div>
        <div className="contentSection" >
          <Filters />
          <ControlsRow visible={showControlsRow}/>
          <ContentList />
        </div>
      </main>
    </div>
  );
}
