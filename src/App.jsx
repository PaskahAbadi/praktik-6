import React from 'react';
import './App.css'; // [cite: 892]
import LifecycleDemo from './components/LifecycleDemo'; // [cite: 893]
import DataFetchingDemo from './components/DataFetchingDemo'; // 
import EffectDependenciesDemo from './components/EffectDependenciesDemo'; // [cite: 895]

function App() { // [cite: 897]
  return (
    <div className="App"> {/* [cite: 903] */}
      <h1>Praktik useEffect dan Lifecycle Pertemuan 6</h1> {/* [cite: 899] */}
      
      <LifecycleDemo /> {/* [cite: 900] */}
      <DataFetchingDemo /> {/* [cite: 912] */}
      <EffectDependenciesDemo /> {/* [cite: 913] */}
      
    </div> // [cite: 914]
  );
}

export default App; // [cite: 916]