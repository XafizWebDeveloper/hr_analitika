import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Branches from './pages/Branches';
import Departments from './pages/Departments';
import FinancialImpact from './pages/FinancialImpact';
import Predictions from './pages/Predictions';
import Onboarding from './pages/Onboarding';
import Employees from './pages/Employees';

function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen relative">
      <Sidebar />
      <div className="flex-1 ml-72 flex flex-col relative z-10">
        <Header />
        <main className="flex-1 p-6 xl:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/branches" element={<Branches />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/financial" element={<FinancialImpact />} />
            <Route path="/predictions" element={<Predictions />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/employees" element={<Employees />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </LanguageProvider>
  );
}
