import { useState } from 'react'

function Settings() {
    const [distanceUnit, setDistanceUnit] = useState('km')

    return (
        <main className="flex-1 min-w-0 p-8">

            <h1 className="text-3xl font-bold mb-2">
                Settings
            </h1>

            <p className="text-gray-400 mb-8">
                Manage your running tracker preferences.
            </p>

            <div className="max-w-4xl space-y-6">

                {/* Measurement preferences */}
                <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6">

                    <h2 className="text-xl font-semibold mb-2">
                        Measurement Preferences
                    </h2>

                    <p className="text-sm text-gray-400 mb-6">
                        Customize how your running statistics are displayed.
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4">

                        <div>
                            <label
                                htmlFor="distanceUnit"
                                className="font-medium"
                            >
                                Distance Unit
                            </label>

                            <p className="text-sm text-gray-400 mt-1">
                                Preferred unit for distance and pace.
                            </p>
                        </div>

                        <select
                            id="distanceUnit"
                            value={distanceUnit}
                            onChange={event => setDistanceUnit(event.target.value)}
                            className="bg-[#141A23] border border-[#293340]
                            rounded-lg px-4 py-2 text-white
                            focus:outline-none focus:border-green-500
                            cursor-pointer"
                        >
                            <option value="km">
                                Kilometres (km)
                            </option>

                            <option value="mi">
                                Miles (mi)
                            </option>
                        </select>

                    </div>

                </div>

                {/* Application information */}
                <div className="bg-[#171E28] border border-[#293340] rounded-xl p-6">

                    <h2 className="text-xl font-semibold mb-6">
                        About
                    </h2>

                    <div className="space-y-4">

                        <div className="flex justify-between">
                            <span className="text-gray-400">
                                Application
                            </span>

                            <span>Running Tracker</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-400">
                                Version
                            </span>

                            <span>1.0.0</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-400">
                                Frontend
                            </span>

                            <span>React</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-400">
                                Backend
                            </span>

                            <span>Spring Boot</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-400">
                                Database
                            </span>

                            <span>PostgreSQL</span>
                        </div>

                    </div>

                </div>

            </div>

        </main>
    )
}

export default Settings