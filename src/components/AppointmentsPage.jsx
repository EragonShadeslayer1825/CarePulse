import { useEffect, useState } from 'react'
import PatientDetail from './PatientDetail'

function AppointmentsPage({ appointments, patients, reports, onComplete, onMissed }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [statusFilter, setStatusFilter] = useState("All")

  useEffect(() => {
    setSelectedPatient(null)}, [searchTerm, statusFilter])
  
  const patientReports = selectedPatient
    ? reports.filter(
        (report) => report.patientId === selectedPatient.id
      )
    : []

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch = appointment.patientName
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === "All" ||
      appointment.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const upcomingCount = appointments.filter(
    (appointment) => appointment.status === "Upcoming"
  ).length

  const completedCount = appointments.filter(
    (appointment) => appointment.status === "Completed"
  ).length

  const cancelledCount = appointments.filter(
    (appointment) => appointment.status === "Cancelled"
  ).length
const missedCount = appointments.filter(
  (appointment) => appointment.status === "Missed"
).length
  const patientAppointments = selectedPatient
    ? appointments.filter(
        (appointment) =>
          appointment.patientId === selectedPatient.id
      )
    : []

  return (
    <div>
      <h2>Appointments</h2>
      <p>View upcoming and previous appointments.</p>

      <div className="appointment-controls">

        <input
          type="text"
          placeholder="Search patients..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Missed">Missed</option>
        </select>

        <button
          className="clear-filters"
          onClick={() => {
            setSearchTerm("")
            setStatusFilter("All")
          }}
        >
          Clear
        </button>

      </div>


      <div className="appointment-summary">

        <div>
          <span>Upcoming</span>
          <strong>{upcomingCount}</strong>
        </div>

        <div>
          <span>Completed</span>
          <strong>{completedCount}</strong>
        </div>

        <div>
          <span>Cancelled</span>
          <strong>{cancelledCount}</strong>
        </div>
<div>
  <span>Missed</span>
  <strong>{missedCount}</strong>
</div>
      </div>


      <table>

        <thead>
          <tr>
            <th>Patient</th>
            <th>Date</th>
            <th>Time</th>
            <th>Type</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>



<tbody>
  {filteredAppointments.length > 0 ? (
    filteredAppointments.map((appointment) => (
      <tr
        key={appointment.id}
        className="appointment-row"
        onClick={() => {
          const patient = patients.find(
            (p) => p.id === appointment.patientId
          )

          setSelectedPatient(patient)
        }}
      >
        <td>{appointment.patientName}</td>
        <td>{appointment.date}</td>
        <td>{appointment.time}</td>
        <td>{appointment.type}</td>

        <td>
          <span
            className={`appointment-status ${appointment.status.toLowerCase()}`}
          >
            {appointment.status}
          </span>
        </td>

        <td>
          {appointment.status === "Upcoming" && (
            <>
              <button
                onClick={(event) => {
                  event.stopPropagation()
                  onComplete(appointment.id)
                }}
              >
                Complete
              </button>

              <button
                onClick={(event) => {
                  event.stopPropagation()
                  onMissed(appointment.id)
                }}
              >
                Missed
              </button>
            </>
          )}
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="6">
        No appointments found.
      </td>
    </tr>
  )}

        </tbody>

      </table>


      {selectedPatient && (
        <PatientDetail
          patient={selectedPatient}
          reports={patientReports}
          appointments={patientAppointments}
          onClose={() => setSelectedPatient(null)}
        />
      )}

    </div>
  )
}

export default AppointmentsPage