import { useState } from 'react'


function PatientDetail({ patient, reports, appointments, onClose }) {
  const [selectedReport, setSelectedReport] = useState(null)

  return (
    
    <div className="patient-detail">

      <div className="patient-header">
        <div>
          <h2>{patient.name}</h2>
          <p>{patient.age} years old</p>
        </div>

        <span className="patient-id">{patient.id}</span>
      </div>


      <div className="detail-section">
        <h4>Care Gap</h4>

        <p>{patient.condition}</p>

        <p>
          <strong>Issue:</strong> {patient.issue}
        </p>

        <p>
        <strong>Priority:</strong>{' '}
        <span className={`priority-badge ${patient.priority.toLowerCase()}`}>
            {patient.priority}
        </span>
        </p>
      </div>


      <div className="detail-section">
        <h4>Latest Lab</h4>

        <p>{patient.lastLab}</p>
      </div>


<div className="detail-section">
  <h4>Appointments</h4>

  {appointments.length > 0 ? (
    <ul className="patient-appointments">
      {appointments.map((appointment) => (
        <li key={appointment.id}>
          <strong>{appointment.type}</strong>
          <span>
            {appointment.date} · {appointment.time}
          </span>
        </li>
      ))}
    </ul>
  ) : (
    <p>No appointments available.</p>
  )}
</div>


      <div className="detail-section">
        <h4>Medical History</h4>

        <ul>
          {patient.medicalHistory.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="detail-section">
  <h4>Reports</h4>

  {reports.length > 0 ? (
    <ul className="patient-reports">
      {reports.map((report) => (
        <li key={report.id}>
<button onClick={() => setSelectedReport(report)}>
  {report.name}
</button>
          <span>
            {report.type} · {report.date}
          </span>
        </li>
      ))}
    </ul>
  ) : (
    <p>No reports available.</p>
  )}
</div>

{selectedReport && (
  <div className="report-detail">
    <h3>{selectedReport.name}</h3>

    <p>
      <strong>Type:</strong> {selectedReport.type}
    </p>

    <p>
      <strong>Date:</strong> {selectedReport.date}
    </p>

    <p>
      <strong>Status:</strong> {selectedReport.status}
    </p>

    <p>Report document preview will be available here.</p>

    <button onClick={() => setSelectedReport(null)}>
      Close Report
    </button>
  </div>
)}

      <button onClick={onClose}>
        Close
      </button>

    </div>
  )
}

export default PatientDetail