
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Medications from './pages/Medications';
import Users from './pages/Users';
import Monitoring from './pages/Monitoring';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import { useStore } from './store';
import { useEffect } from 'react';
import ErrorBoundary from './components/ErrorBoundary';




function App() {
  console.log('App is rendering');
  // Listen for Sidebar dark mode toggle event and update Zustand store
  const toggleDarkMode = useStore(state => state.toggleDarkMode);
  useEffect(() => {
    const handler = () => toggleDarkMode();
    window.addEventListener('toggle-dark-mode', handler);
    return () => window.removeEventListener('toggle-dark-mode', handler);
  }, [toggleDarkMode]);

  return (
    <ErrorBoundary fallback={<div style={{padding: 40, fontSize: 32, color: 'red'}}>Something went wrong rendering the app.</div>}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="medications" element={<Medications />} />
            <Route path="users" element={<Users />} />
            <Route path="monitoring" element={<Monitoring />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
