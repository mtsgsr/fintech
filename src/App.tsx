import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/tokens.css";
import "./styles/global.css";

import { DataContextProvider } from "./context/DataContext";
import { PreferencesProvider } from "./context/PreferencesContext";

import Sidenav from "./components/Sidenav";
import Header from "./components/Header";

import Summary from "./pages/Summary";
import Sales from "./pages/Sales";
import Sale from "./pages/Sale";

function App() {
  return (
    <BrowserRouter>
      <PreferencesProvider>
        <DataContextProvider>
          <div className="app-shell">
            <Sidenav />
            <main className="app-main">
              <Header />
              <Routes>
                <Route path="/" element={<Summary />} />
                <Route path="/sales" element={<Sales />} />
                <Route path="/sales/:id" element={<Sale />} />
              </Routes>
            </main>
          </div>
        </DataContextProvider>
      </PreferencesProvider>
    </BrowserRouter>
  );
}

export default App;
