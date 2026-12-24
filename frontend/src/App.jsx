import { useEffect, useState } from 'react'

import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SharedLayout from './layoutShared/sharedLayout'
import Overview from './components/dashboard/overview'
import Dashboard from './pages/dashboard'
import StateIntelligence from './components/dashboard/stateIntelligence'
import EnergyProjects from './components/dashboard/energyProjects'
import DataManagement from './components/dashboard/dataManagement'
import LoadingScreen from './loading/loadingScreen'

function App() {

    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        const initializeApp = async () => {
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/dashboard/summary`
                );

                if (!response.ok) {
                    throw new Error("Backend connection failed");
                }

            } catch (error) {
                console.error("Application initialization error:", error);
            } finally {
                setInitializing(false);
            }
        };

        initializeApp();
    }, []);

    if (initializing) {
        return <LoadingScreen />;
    }
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<SharedLayout />}>
                        <Route index element={<Dashboard />} />
                        <Route path="/overview" element={<Overview />} />
                        <Route path="/states" element={<StateIntelligence />} />
                        <Route path="/projects" element={<EnergyProjects />} />
                        <Route path="/data" element={<DataManagement />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default App
