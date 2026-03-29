import { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import InventoryApp from './tasks/Task1_Inventory/InventoryApp'
import DiscussionApp from './tasks/Task2_Discussion/DiscussionApp'
import KanbanApp from './tasks/Task3_Kanban/KanbanApp'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('inventory')

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'inventory':
        return <InventoryApp />
      case 'discussion':
        return <DiscussionApp />
      case 'kanban':
        return <KanbanApp />
      default:
        return <InventoryApp />
    }
  }

  return (
    <div className="app">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="app__content">
        {renderActiveTab()}
      </main>
    </div>
  )
}

export default App
