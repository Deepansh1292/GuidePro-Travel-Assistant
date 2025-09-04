import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#417ece] to-[#2c4c8c]">
      <Header />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}

export default App;
