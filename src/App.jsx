import Welcome from './components/Welcome'
import StatCard from './components/StatCard'
import './App.css'
import Sidebar from './components/Sidebar'
import AttentionList from './components/AttentionList'
import PatientsPage from './components/PatientsPage'
import { useState } from 'react'
import AppointmentsPage from './components/AppointmentsPage'
import ReportsPage from './components/ReportsPage'
import PatientDetail from './components/PatientDetail'

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [dashboardPatient, setDashboardPatient] = useState(null)
  const [overduePatient, setOverduePatient] = useState(null)

  const reports = [
    {
      id: "R001",
      patientId: "P001",
      patientName: "Rahul Sharma",
      name: "HbA1c Report",
      type: "Lab",
      date: "2026-08-08",
      status: "Available"
    },
    {
      id: "R002",
      patientId: "P002",
      patientName: "Priya Mehta",
      name: "CBC Report",
      type: "Lab",
      date: "2026-08-07",
      status: "Available"
    },
    {
      id: "R003",
      patientId: "P003",
      patientName: "Amit Patel",
      name: "Blood Pressure Report",
      type: "Clinical",
      date: "2026-08-05",
      status: "Available"
    }
  ]

  const patients = [
    {
      id: "P001",
      name: "Rahul Sharma",
      age: 54,
      condition: "Diabetes",
      issue: "HbA1c overdue",
      priority: "High",
      overdue: true,
      lastLab: "HbA1c: 8.4%",
      nextAppointment: "2026-08-15",
      medicalHistory: [
        "Type 2 Diabetes — diagnosed 2018",
        "Hypertension — diagnosed 2021"
      ]
    },
    {
      id: "P002",
      name: "Priya Mehta",
      age: 47,
      condition: "Cancer",
      issue: "Follow-up overdue",
      priority: "High",
      overdue: true,
      lastLab: "CBC: Normal",
      nextAppointment: "2026-08-18",
      medicalHistory: [
        "Breast cancer — diagnosed 2024",
        "Undergoing follow-up treatment"
      ]
    },
    {
      id: "P003",
      name: "Amit Patel",
      age: 61,
      condition: "Hypertension",
      issue: "BP review due",
      priority: "Medium",
      overdue: false,
      lastLab: "BP: 148/92 mmHg",
      nextAppointment: "2026-08-22",
      medicalHistory: [
        "Hypertension — diagnosed 2019",
        "High cholesterol — diagnosed 2022"
      ]
    }
  ]

  const [appointments, setAppointments] = useState([
    {
      id: "A001",
      patientId: "P001",
      patientName: "Rahul Sharma",
      date: "2026-08-15",
      time: "10:00 AM",
      type: "Diabetes follow-up",
      status: "Upcoming"
    },
    {
      id: "A002",
      patientId: "P002",
      patientName: "Priya Mehta",
      date: "2026-08-18",
      time: "11:30 AM",
      type: "Cancer follow-up",
      status: "Upcoming"
    },
    {
      id: "A003",
      patientId: "P003",
      patientName: "Amit Patel",
      date: "2026-08-22",
      time: "09:30 AM",
      type: "Blood pressure review",
      status: "Upcoming"
    }
  ])

  const totalPatients = patients.length

  const highPriorityPatients = patients.filter(
    (patient) => patient.priority === "High"
  ).length

  const overduePatients = patients.filter(
    (patient) => patient.overdue
  ).length

  const upcomingAppointments = appointments.filter(
    (appointment) => appointment.status === "Upcoming"
  )

  const overduePatientsList = patients.filter(
    (patient) => patient.overdue
  )

  const dashboardReports = dashboardPatient
    ? reports.filter(
        (report) => report.patientId === dashboardPatient.id
      )
    : []

  const dashboardAppointments = dashboardPatient
    ? appointments.filter(
        (appointment) =>
          appointment.patientId === dashboardPatient.id
      )
    : []

  const overdueReports = overduePatient
    ? reports.filter(
        (report) => report.patientId === overduePatient.id
      )
    : []

  const overdueAppointments = overduePatient
    ? appointments.filter(
        (appointment) =>
          appointment.patientId === overduePatient.id
      )
    : []

  return (
    <div className="app">

      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      <main>

        {/* DASHBOARD */}

        {currentPage === "dashboard" && (
          <>

            <h1>CarePulse</h1>
            <p>Population Health Management</p>

            <Welcome name="Dr. Sharma" />

            <div className="stats-card">

              <StatCard
                title="Total Patients"
                value={totalPatients}
                description="Patients under care"
              />

              <StatCard
                title="High Priority Patients"
                value={highPriorityPatients}
                description="Need immediate attention"
              />

              <StatCard
                title="Overdue"
                value={overduePatients}
                description="Require follow-up"
              />

            </div>


            {/* UPCOMING APPOINTMENTS */}

            <div className="dashboard-section">

              <h3>Upcoming Appointments</h3>

              <table>

                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Type</th>
                  </tr>
                </thead>

                <tbody>

                  {upcomingAppointments.map((appointment) => (

                    <tr
                      key={appointment.id}
                      className="appointment-row"
                      onClick={() => {
                        const patient = patients.find(
                          (p) => p.id === appointment.patientId
                        )

                        setDashboardPatient(patient)
                      }}
                    >

                      <td>{appointment.patientName}</td>

                      <td>{appointment.date}</td>

                      <td>{appointment.time}</td>

                      <td>{appointment.type}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>


            {dashboardPatient && (
              <PatientDetail
                patient={dashboardPatient}
                reports={dashboardReports}
                appointments={dashboardAppointments}
                onClose={() => setDashboardPatient(null)}
              />
            )}


            {/* OVERDUE PATIENTS */}

            <div className="dashboard-section">

              <h3>Overdue Patients</h3>

              <table>

                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Issue</th>
                    <th>Priority</th>
                  </tr>
                </thead>

                <tbody>

                  {overduePatientsList.map((patient) => (

                    <tr
                      key={patient.id}
                      className="patient-row"
                      onClick={() => setOverduePatient(patient)}
                    >

                      <td>{patient.name}</td>

                      <td>{patient.issue}</td>

                      <td>
                        <span
                          className={`priority-badge ${patient.priority.toLowerCase()}`}
                        >
                          {patient.priority}
                        </span>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>


            {overduePatient && (
              <PatientDetail
                patient={overduePatient}
                reports={overdueReports}
                appointments={overdueAppointments}
                onClose={() => setOverduePatient(null)}
              />
            )}


            {/* ATTENTION LIST */}

            <div className="dashboard-section">

              <AttentionList
                patients={patients}
                reports={reports}
                appointments={appointments}
              />

            </div>

          </>
        )}


        {/* PATIENTS PAGE */}

        {currentPage === "patients" && (
          <PatientsPage
            patients={patients}
            reports={reports}
            appointments={appointments}
          />
        )}


        {/* APPOINTMENTS PAGE */}

        {currentPage === "appointments" && (
          <AppointmentsPage
            appointments={appointments}
            patients={patients}
            reports={reports}

            onComplete={(appointmentId) => {
              setAppointments(
                appointments.map((appointment) =>
                  appointment.id === appointmentId
                    ? {
                        ...appointment,
                        status: "Completed"
                      }
                    : appointment
                )
              )
            }}

            onMissed={(appointmentId) => {
              setAppointments(
                appointments.map((appointment) =>
                  appointment.id === appointmentId
                    ? {
                        ...appointment,
                        status: "Missed"
                      }
                    : appointment
                )
              )
            }}
          />
        )}


        {/* REPORTS PAGE */}

        {currentPage === "reports" && (
          <ReportsPage
            reports={reports}
          />
        )}

      </main>

    </div>
  )
}

export default App