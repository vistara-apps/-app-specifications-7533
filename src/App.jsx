import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import MemeCoinDetail from './components/MemeCoinDetail'

function App() {
  const [selectedCoin, setSelectedCoin] = useState(null)
  const [activeView, setActiveView] = useState('dashboard')

  return (
    <div className="min-h-screen bg-bg text-white flex">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-hidden">
        {activeView === 'dashboard' && (
          <Dashboard 
            onCoinSelect={setSelectedCoin}
            selectedCoin={selectedCoin}
          />
        )}
        {selectedCoin && (
          <MemeCoinDetail 
            coin={selectedCoin} 
            onBack={() => setSelectedCoin(null)}
          />
        )}
      </main>
    </div>
  )
}

export default App