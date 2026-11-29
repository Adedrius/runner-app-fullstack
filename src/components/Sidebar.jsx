import { NavLink } from 'react-router-dom'

function Sidebar() {
    const menuItems = [
        { name: 'Dashboard', path: '/' },
        { name: 'Run History', path: '/runs' },
        { name: 'Add Run', path: '/runs/add' },
        { name: 'Analytics', path: '/analytics' }
    ]

    // Apply styling based on the active route
    const linkStyle = ({ isActive }) =>
        `block px-4 py-3 rounded-lg transition-colors ${
            isActive
                ? 'bg-green-400/10 text-green-400'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
        }`

    return (
        <aside className="w-64 shrink-0 min-h-screen bg-[#141A23] border-r border-[#293340] flex flex-col p-6">

            {/* Application logo */}
            <h1 className="text-2xl font-bold text-green-400 mb-12">
                RUN<span className="text-white">TRACK</span>
            </h1>

            {/* Navigation menu */}
            <p className="text-xs text-gray-500 uppercase mb-4">
                Workspace
            </p>

            <nav className="flex flex-col gap-2">
                {menuItems.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={linkStyle}
                        end
                    >
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            {/* Settings navigation */}
            <div className="mt-auto">
                <NavLink to="/settings" className={linkStyle}>
                    Settings
                </NavLink>
            </div>

        </aside>
    )
}

export default Sidebar