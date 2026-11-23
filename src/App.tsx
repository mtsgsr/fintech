import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/tokens.css";
import "./styles/global.css";

import { DataContextProvider } from "./context/DataContext";
import { PreferencesProvider } from "./context/PreferencesContext";

import Sidenav from "./components/Sidenav";
import Header from "./components/Header";
import Skeleton from "./components/Skeleton";
import Settings from "./pages/Settings";

const Summary = React.lazy(() => import("./pages/Summary"));
const Sales = React.lazy(() => import("./pages/Sales"));
const Sale = React.lazy(() => import("./pages/Sale"));
const NotFound = React.lazy(() => import("./pages/NotFound"));

const RouteFallback = () => (
  <div className="route-fallback" aria-label="Loading page">
    <div className="route-fallback-grid">
      {[0, 1, 2, 3].map(idx => (
        <div key={idx} className="route-fallback-card">
          <Skeleton width="45%" height={14} />
          <Skeleton width="75%" height={30} />
          <Skeleton width="60%" height={14} />
        </div>
      ))}
    </div>
    <div className="route-fallback-card">
      <Skeleton width="30%" height={20} />
      <Skeleton height={300} />
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <PreferencesProvider>
        <DataContextProvider>
          <div className="app-shell">
            <Sidenav />
            <main className="app-main">
              <Header />
              <React.Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<Summary />} />
                  <Route path="/sales" element={<Sales />} />
                  <Route path="/sales/:id" element={<Sale />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </React.Suspense>
            </main>
          </div>
        </DataContextProvider>
      </PreferencesProvider>
    </BrowserRouter>
  );
}

export default App;
