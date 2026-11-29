import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import RunHistory from './pages/RunHistory'
import AddRun from './pages/AddRun'
import RunDetails from './pages/RunDetails'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'

function App() {
    return (
        <BrowserRouter>
            <div className="flex min-h-screen bg-[#0D1117] text-white">

                <Sidebar />

                {/* Application routes */}
                <div className="flex-1 min-w-0">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/runs" element={<RunHistory />} />
                        <Route path="/runs/add" element={<AddRun />} />
                        <Route path="/runs/:id" element={<RunDetails />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/settings" element={<Settings />} />
                    </Routes>
                </div>

            </div>
        </BrowserRouter>
    )
}

export default App