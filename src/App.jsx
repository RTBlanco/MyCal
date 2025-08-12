import { useState } from 'react'
import './App.css'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from "@fullcalendar/interaction"
import bootstrap5Plugin from '@fullcalendar/bootstrap5'
import Banner from './Banner'


const today = new Date()
const tomorrow = new Date(today)
tomorrow.setDate(tomorrow.getDate() + 1)

const events = [
  {
    // id: '1',
    title: 'Meeting',
    start: today.toISOString().slice(0, 10), // ISO string for compatibility
    // end: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour later
    allDay: true,
    // backgroundColor: '#378006',
    // borderColor: '#378006',
    // textColor: '#fff',
    editable: true,
    overlap: true,
    display: 'auto',
    extendedProps: {
      description: 'Team meeting to discuss project status',
      location: 'Conference Room A',
      owner: "Tim"
    }
  },

  {
    // id: '1',
    title: 'Meeting',
    start: tomorrow.toISOString().slice(0, 10), // ISO string for compatibility
    // end: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour later
    allDay: true,
    // backgroundColor: '#378006',
    // borderColor: '#378006',
    // textColor: '#fff',
    editable: true,
    overlap: true,
    display: 'auto',
    extendedProps: {
      description: 'Why is jim treating the magician so poorly',
      location: 'Conference Room A',
      owner: "Jim"
    }
  }
]

const App = () => {
  const [calState, setCalState] = useState({})

  function renderEventContent(eventInfo) {
    return (
      <>
        <b>{eventInfo.timeText}</b>
        <i>{eventInfo.event.title}</i>
      </>
    )
  }

  const handleDateClick = (arg) => {
    console.log(arg)
  }

  const handleEventClick = (e) => {
    console.log(e.event.extendedProps)
    setCalState(e.event.extendedProps)
  }

  return (
    <div id="calendarArea">
      <h1>MyCalendar</h1>
      Calendar DATA: {Object.keys(calState).length > 0 && <Banner event={calState} />}
      <FullCalendar
        themeSystem='bootstrap5'
        plugins={[dayGridPlugin, interactionPlugin, bootstrap5Plugin]}
        initialView='dayGridMonth'
        weekends={false}
        eventColor='#378006'
        events={events}
        eventContent={renderEventContent}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
      />
    </div>
  )
}

export default App
