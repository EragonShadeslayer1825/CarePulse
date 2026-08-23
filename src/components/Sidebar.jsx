function Sidebar({ currentPage, onPageChange }) {
  return (
    <aside className="sidebar">

      <h3>CarePulse</h3>

      <nav>

        <button
          className={currentPage === "dashboard" ? "active" : ""}
          onClick={() => onPageChange("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={currentPage === "patients" ? "active" : ""}
          onClick={() => onPageChange("patients")}
        >
          Patients
        </button>

        <button
          className={currentPage === "appointments" ? "active" : ""}
          onClick={() => onPageChange("appointments")}
        >
          Appointments
        </button>

        <button
          className={currentPage === "reports" ? "active" : ""}
          onClick={() => onPageChange("reports")}
        >
          Reports
        </button>

      </nav>

    </aside>
  )
}

export default Sidebar