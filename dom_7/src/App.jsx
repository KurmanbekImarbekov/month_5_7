import "./App.css";
import { Routes, Route } from "react-router-dom";

import AboutUsPage from "./pages/AboutUsPage/AboutUsPage";
import AddAddressPage from "./pages/AddAddressPage/AddAddressPage";
import AddDescriptionPage from "./pages/AddDescriptionPage/AddDescriptionPage";
import ViewPage from "./pages/ViewPage/ViewPage";

function App() {
  return (
    <>
 
      <Routes>
        <Route path="/" element={<AboutUsPage />} />
        <Route path="/address" element={<AddAddressPage />} />
        <Route path="/description" element={<AddDescriptionPage />} />
        <Route path="/view" element={<ViewPage />} />
        <Route path="*" element={<AboutUsPage />} />
      </Routes>
    </>
  );
}

export default App;
