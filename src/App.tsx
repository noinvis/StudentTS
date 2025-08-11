import { lazy, memo, Suspense } from 'react';
import { BrowserRouter } from 'react-router-dom';

const Home = lazy(() => import('./pages/home/Home'));

const App = () => {
  return (
    <BrowserRouter>
      <div className="App">
        <Suspense fallback={<div>Loading...</div>}>
          <Home />
        </Suspense>
      </div>
    </BrowserRouter>
  );
};

export default memo(App);
