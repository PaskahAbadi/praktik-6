import React, { useState, useEffect } from 'react'; // [cite: 7]

const LifecycleDemo = () => { // [cite: 8]
  const [count, setCount] = useState(0); // 
  const [isVisible, setIsVisible] = useState(true); // [cite: 12]

  // Effect tanpa dependencies - run setelah setiap render [cite: 15, 16]
  useEffect(() => {
    console.log('Effect tanpa dependencies dijalankan setelah setiap render'); // [cite: 20, 21, 22]
  }); // [cite: 24]

  // Effect dengan empty dependencies - run sekali setelah mount [cite: 28, 29]
  useEffect(() => {
    console.log('Component mounted - effect dengan []'); // [cite: 34]
    
    return () => { // [cite: 35]
      console.log('Cleanup dari effect dengan [] (component akan unmount)'); // [cite: 36, 37]
    };
  }, []); // [cite: 41]

  // Effect dengan dependency [count] - run ketika count berubah [cite: 53]
  useEffect(() => {
    console.log('Count berubah:', count); // [cite: 54]
    // Update document title [cite: 55]
    document.title = `Count: ${count}`; // [cite: 49, 57]
    
    return () => { // [cite: 56]
      console.log('Cleanup sebelum count effect dijalankan lagi'); // [cite: 58]
    };
  }, [count]); // [cite: 62]

  // Effect dengan dependency [isVisible] [cite: 65]
  useEffect(() => {
    console.log('Visibility berubah:', isVisible); // [cite: 69]
  }, [isVisible]); // [cite: 71]

  const increment = () => { // [cite: 74]
    setCount(prev => prev + 1); // [cite: 76]
  };

  const toggleVisibility = () => { // [cite: 81]
    setIsVisible(prev => !prev); // [cite: 83]
  };

  return ( // [cite: 88]
    <div className="lifecycle-demo"> {/* [cite: 90] */}
      <h2>Demo Lifecycle dengan useEffect</h2>
      
      <div className="counter-section">
        <h3>Counter: {count}</h3>
        <button onClick={increment} className="btn btn-primary">
          Tambah Count
        </button>
      </div>
      
      <div className="visibility-section">
        <button onClick={toggleVisibility} className="btn btn-secondary">
          {isVisible ? 'Sembunyikan' : 'Tampilkan'} Pesan
        </button>
        {isVisible && (
          <div className="message-box">
            <p>Pesan ini {isVisible ? 'terlihat' : 'tersembunyi'}</p>
            <p>Count saat ini: {count}</p>
          </div>
        )}
      </div>
      
      <div className="explanation">
        <h4>Perhatikan Console Browser:</h4>
        <p>Buka Developer Tools (F12) dan lihat console untuk melihat kapan effects dijalankan</p>
      </div>
    </div>
  );
};

export default LifecycleDemo; // [cite: 91]