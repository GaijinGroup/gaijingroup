import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useReducedMotion } from '../lib/useReducedMotion';
import { Home } from '../pages/Home';
import { Garage } from '../pages/Garage';
import { NotFound } from '../pages/NotFound';
import { ScrollManager } from './ScrollManager';

export function App() {
  const { reduced, toggleReducedMotion } = useReducedMotion();

  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              reducedMotion={reduced}
              onToggleReducedMotion={toggleReducedMotion}
            />
          }
        />
        <Route
          path="/garage"
          element={
            <Garage
              reducedMotion={reduced}
              onToggleReducedMotion={toggleReducedMotion}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
