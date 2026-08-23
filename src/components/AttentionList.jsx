import PatientRow from './PatientRow'
import { useState } from 'react'
import PatientDetail from './PatientDetail'

function AttentionList({patients, reports, appointments}) {
  const [selectedPatient, setSelectedPatient] = useState(null)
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
<h3>Patients Requiring Attention</h3>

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
{patients
  .filter((patient) => patient.priority === "High")
  .map((patient) => (
    <PatientRow
      key={patient.id}
      patient={patient}
      onSelect={setSelectedPatient}
    />
  ))}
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

export default AttentionList