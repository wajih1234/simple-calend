import React from "react";
import moment from "moment";
import { Calendar, momentLocalizer ,Views} from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

const events = [
  { title: "Meeting", start: new Date(2025, 8, 25, 10), end: new Date(2025, 8, 28, 11) },
  {title:" acpc",start:new Date(2025, 8, 29, 10), end: new Date(2025, 8, 30, 11) }
];

function App() {
  return (
    <div style={{ height: "1000px",width:"1000px", padding: "20px" }}>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor={"start"}
        endAccessor={"end"}
        onSelectEvent={(event)=>alert(event.start)}
       views={[Views.MONTH, Views.WEEK]}  
      />
    </div>
  );
}

export default App;
