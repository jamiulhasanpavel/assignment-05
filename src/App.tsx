import { useEffect, useState } from 'react'
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import TechnologyList from "./Components/TechnologyList";
import YourStack from "./Components/YourStack";
import Footer from "./Components/Footer";
import './App.css'

export type Technology = {
  id: number;
  name: string;
  description: string;
  category: string;
  difficulty: string;
  rating: number;
  badge: string;
  icon: string;
};

function App() {
  const [stack, setStack] = useState<Technology[]>([]);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;

    const timeoutId = window.setTimeout(() => setToast(''), 2500);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  const addToStack = (technology: Technology) => {
    if (stack.some((item) => item.id === technology.id)) {
      return;
    }

    setStack((prev) => {
      if (prev.some((item) => item.id === technology.id)) {
        return prev;
      }
      return [...prev, technology];
    });
    setToast(`${technology.name} added to your stack`);
  };

  const removeFromStack = (technologyName: string) => {
    setStack((prev) => prev.filter((technology) => technology.name !== technologyName));
    setToast(`${technologyName} removed from your stack`);
  };

  const removeAllFromStack = () => {
    setStack([]);
    setToast('Your stack has been cleared');
  };

  return (
    <>
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar/>
      <main>
        <Hero />
        <div className="mx-auto max-w-[1126px] px-6 py-12">
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
            <TechnologyList
              onAdd={addToStack}
              selectedIds={stack.map((technology) => technology.id)}
            />
            <YourStack
              stack={stack}
              onRemove={removeFromStack}
              onRemoveAll={removeAllFromStack}
            />
          </div>
        </div>
      </main>
       <Footer/>
       {toast && (
         <div
           role="status"
           aria-live="polite"
           className="fixed bottom-6 right-6 z-50 rounded-xl bg-gray-950 px-5 py-3 text-sm font-semibold text-white shadow-xl"
         >
           {toast}
         </div>
       )}
     </div>
    </>
  )
}

export default App
