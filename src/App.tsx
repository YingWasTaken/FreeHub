import "./App.scss";

import { useEffect } from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    useLocation,
} from "react-router-dom";

import Home from "./pages/Home/Home";
import CategoryPage from "./pages/CategoryPage/CategoryPage";
import SearchPage from "./pages/SearchPage/SearchPage";
import PrivacyPage from "./pages/PrivacyPage/PrivacyPage";
import Sidebar from "./components/Sidebar/Sidebar";

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

export default function App() {
    return (
        <Router>
            <ScrollToTop />
            <a className="skip-link" href="#content">
                Skip to Content
            </a>
            <Sidebar />
            <main className="app-main" id="content" tabIndex={-1}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    <Route path="/:category"element={<CategoryPage />} />
                </Routes>
            </main>
        </Router>
    );
}
