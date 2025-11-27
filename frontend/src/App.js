import "./App.css";
import Login from "./components/Login/userLogin";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Register from "./components/Register/userRegister";
import EventList from "./components/EventList/eventList";
import EventDisplay from "./components/EventData/eventDataList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import CustomNavbar from "./components/Navbar/customNavbar";
import LandingPage from "./components/Home/Landing";

const App = () => {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        <Route path="/" element={<Login />} />
        {/* <Route path="/navbar" element={<CustomNavbar />} /> */}
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<LandingPage />} />
        <Route path="/addevent" element={<EventList />} />
        <Route path="/eventdata" element={<EventDisplay />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
