import { useState } from 'react'
import PatientRow from './PatientRow'
import PatientDetail from './PatientDetail'

function PatientsPage({ patients, reports, appointments }) {
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [priorityFilter, setPriorityFilter] = useState("All")

 const [sortBy, setSortBy] = useState("name")
  const filteredPatients = patients.filter((patient) => {
    const matchesSearch = patient.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesPriority =
      priorityFilter === "All" ||
      patient.priority === priorityFilter

    return matchesSearch && matchesPriority
  })

  const sortedPatients = [...filteredPatients].sort((a,b) => {
    if(sortBy == "name"){
      return a.name.localeCompare(b.name)}
    
    if (sortBy === "age") {
    return a.age - b.age
  }

    if (sortBy === "priority") {
    const priorityOrder = {
      High: 1,
      Medium: 2,
      Low: 3
    }

    return priorityOrder[a.priority] - priorityOrder[b.priority]}

    return 0;
  })


  const patientReports = selectedPatient
    ? reports.filter(
        (report) => report.patientId === selectedPatient.id
      )
    : []

  const patientAppointments = selectedPatient
    ? appointments.filter(
        (appointment) => appointment.patientId === selectedPatient.id
      )
    : []

  return (
    <div>
      <h2>Patients</h2>
      <p>View and manage all your patients.</p>
<div className="patient-controls">
      <input
        className="patient-search"
        type="text"
        placeholder="Search patients..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />

      <button className="clear-filters"
      onClick={() => {
        setSearchTerm("")
        setPriorityFilter("All")
        setSortBy("name")
      }}>
Clear </button>

      <select
        value={priorityFilter}
        onChange={(event) => setPriorityFilter(event.target.value)}
      >
        <option value="All">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select
        value ={sortBy}
        onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="name"> Sort by Name</option>
          <option value="age"> Sort by Age</option>
          <option value="value"> Sort by Priority</option>
        </select>
</div>
      <table>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Age</th>
            <th>Condition</th>
            <th>Issue</th>
            <th>Priority</th>
          </tr>
        </thead>

        <tbody>
          {filteredPatients.length > 0 ? (
            sortedPatients.map((patient) => (
              <PatientRow
                key={patient.id}
                patient={patient}
                onSelect={setSelectedPatient}
              />
            ))
          ) : (
            <tr>
              <td colSpan="5">
                No patients found.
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

export default PatientsPage