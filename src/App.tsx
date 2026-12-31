import { Route, Routes } from "react-router-dom";
//hooks

// jsx -------------------
import Home from "./components/sestions/Home";
import MainLayout from "./layouts/mainLayout";
import Favorites from "./components/pages/Favorites";

//jsx icons -------------------------
function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
      </Route>
    </Routes>
  );
}

export default App;
