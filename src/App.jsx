import "./App.css";
import { Route, Routes, Navigate } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import DashboardPage from "./pages/DashboardPage";
import ContactsPage from "./pages/ContactsPage";
import FavoritesPage from "./pages/FavoritesPage";

function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/contacts" element={<ContactsPage />} />
                <Route path="/favorites" element={<FavoritesPage />} />
                {/* <Route path="/settings" element={<SettingPage />} /> */}
                {/* <Route path="/404" element={<NotFoundPahe />} /> */}
            </Route>
        </Routes>
    );
}

export default App;
