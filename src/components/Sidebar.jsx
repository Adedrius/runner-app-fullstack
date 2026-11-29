function Sidebar() {
    const menuItems = [
        'Dashboard',
        'Run History',
        'Add Run',
        'Analytics'
    ]

    return (
        <aside className="w-64 min-h-screen bg-[#141A23] border-r border-[#293340] flex flex-col p-6">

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
                    <button
                        key={item}
                        className={`text-left px-4 py-3 rounded-lg transition-colors ${
                            item === 'Dashboard'
                                ? 'bg-green-400/10 text-green-400'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                        }`}
                    >
                        {item}
                    </button>
                ))}
            </nav>

            {/* Settings */}
            <button className="mt-auto text-left px-4 py-3 text-gray-400 hover:text-white">
                Settings
            </button>

        </aside>
    )
}

export default Sidebar