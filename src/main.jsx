import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.jsx";
import Address from "./components/Address.jsx";
import PersonalInfo from "./components/PersonalInfo.jsx";
import ContextProvider from "./ContextProvider.jsx";
import "./index.css";
import { ToastContainer } from "react-toastify";
import SubmittedData from "./components/SubmittedData.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <ContextProvider>
                <Routes>
                    <Route index element={<App />} />
                    <Route path="/personal" element={<PersonalInfo />} />
                    <Route path="/address" element={<Address />} />
                    <Route path="/submitted" element={<SubmittedData />} />
                </Routes>
            </ContextProvider>
        </BrowserRouter>
        <ToastContainer />
    </StrictMode>
);
