import { Route, Routes } from "react-router-dom";
import AddEvent from "./Admin/AddEvent";
import EventList from "./Admin/EvenList";
import "./App.css";
import CalendarView from "./User/CalendarView";
import Navbar from "./Common/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<CalendarView />} />
        <Route path="/add-event" element={<AddEvent />} />
        <Route path="/event-list" element={<EventList />} />
      </Routes>
    </>
  );
}

export default App;
