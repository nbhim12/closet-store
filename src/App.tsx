import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import StorePage from './pages/StorePage';
import { fetchAllContents } from './features/contents/contentSlice';
import type { AppDispatch } from './store';

export default function App() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchAllContents());
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/" element={<StorePage />} />
    </Routes>
  );
}