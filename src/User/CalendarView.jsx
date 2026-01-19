import moment from "moment";
import { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import { useSelector } from "react-redux";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "./calendarview.css";

const localizer = momentLocalizer(moment);

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="cv-modal-overlay">
      <div className="cv-modal">
        <button className="cv-modal-close" onClick={onClose}>
          &times;
        </button>
        {children}
      </div>
    </div>
  );
};

const CalendarView = () => {
  const eventsRedux = useSelector((state) => state.events);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const calendarEvents = eventsRedux.map((event, index) => {
    const start = event.startDate
      ? moment(event.startDate).toDate()
      : moment(event.date).toDate();

    const end = event.endDate
      ? moment(event.endDate).toDate()
      : moment(event.date).add(1, "hour").toDate();

    return {
      id: index,
      title: event.title,
      start,
      end,
      description: event.description,
      color: event.color || "#8976c8ff",
    };
  });

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
    setIsModalOpen(false);
  };

  const eventPropGetter = (event) => {
    const backgroundColor = event.color || "#0c774eff";

    return {
      style: {
        backgroundColor,
        borderRadius: "5px",
        color: "#ffffff",
        border: "0",
        padding: "2px 4px",
        cursor: "pointer",
        fontSize: "0.85rem",
      },
    };
  };

  return (
    <div className="calendar-container">
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        style={{ height: 600 }}
        eventPropGetter={eventPropGetter}
        onSelectEvent={handleSelectEvent}
        views={["month", "week", "day", "agenda"]}
      />

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        {selectedEvent && (
          <div className="cv-modal-content">
            <h2 className="cv-modal-title">{selectedEvent.title}</h2>

            <p className="cv-modal-row">
              <strong>Start:</strong>{" "}
              {moment(selectedEvent.start).format("MMMM Do YYYY, h:mm a")}
            </p>

            <p className="cv-modal-row">
              <strong>End:</strong>{" "}
              {moment(selectedEvent.end).format("MMMM Do YYYY, h:mm a")}
            </p>

            {selectedEvent.description && (
              <p className="cv-modal-description">
                <strong>Description:</strong> {selectedEvent.description}
              </p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CalendarView;
