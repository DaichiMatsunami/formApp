import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <>
      <Header />

      <div className="app-layout">
        <Sidebar />

        <main>
          <Dashboard />
        </main>
      </div>
    </>
  );
}