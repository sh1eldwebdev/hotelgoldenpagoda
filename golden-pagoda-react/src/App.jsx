import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { BookingProvider } from "./components/Booking";
import Home from "./pages/Home";
import About from "./pages/About";
import Rooms from "./pages/Rooms";
import RoomDetail from "./pages/RoomDetail";
import Explore from "./pages/Explore";
import District from "./pages/District";
import Contact from "./pages/Contact";
import LiveConditions from "./pages/LiveConditions";

export default function App() {
  return (
    <BookingProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="rooms" element={<Rooms />} />
          <Route path="rooms/:slug" element={<RoomDetail />} />
          <Route path="explore" element={<Explore />} />
          <Route path="explore/:slug" element={<District />} />
          <Route path="contact" element={<Contact />} />
          <Route path="live-conditions" element={<LiveConditions />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BookingProvider>
  );
}
