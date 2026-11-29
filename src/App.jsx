import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'

function App() {
    return (
        <div className="flex min-h-screen bg-[#0D1117] text-white">
            <Sidebar />
            <Dashboard />
        </div>
    )
}

export default App