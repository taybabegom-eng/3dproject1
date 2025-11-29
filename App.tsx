import React, { Suspense } from 'react';
import MapScene from './components/Scene/MapScene';
import Overlay from './components/UI/Overlay';
import { Loader2 } from 'lucide-react';

const LoadingScreen = () => (
  <div className="absolute inset-0 flex flex-col items-center justify-center bg-stone-100 z-50">
    <Loader2 className="w-10 h-10 text-emerald-600 animate-spin mb-4" />
    <p className="text-stone-600 font-semibold animate-pulse">মদীনার ম্যাপ লোড হচ্ছে...</p>
  </div>
);

function App() {
  return (
    <div className="relative w-full h-screen bg-stone-200 overflow-hidden font-sans">
      <Suspense fallback={<LoadingScreen />}>
        <div className="absolute inset-0 z-0">
            <MapScene />
        </div>
      </Suspense>
      <Overlay />
    </div>
  );
}

export default App;
