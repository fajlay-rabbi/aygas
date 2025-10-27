import { BrowserRouter, Routes, Route } from "react-router-dom";
import QueuePage from "./pages/queue/page";
import IntakePage from "./pages/intake/page";
import LoginPage from "./pages/login/page";
import OrdersPage from "./pages/orders/page";
import ProfilePage from "./pages/profile/page";
import ScanPage from "./pages/scan/page";
import UnauthorizedPage from "./pages/unauthorized/page";
import VisitPage from "./pages/visit/page";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<QueuePage />} />
        <Route path="/intake" element={<IntakePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/scan" element={<ScanPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="/visit/:id" element={<VisitPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
