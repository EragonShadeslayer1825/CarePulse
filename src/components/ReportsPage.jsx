import { useEffect, useState } from 'react'

function ReportsPage({ reports }) {
  const [selectedReport, setSelectedReport] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("All")

  // Close report when filters change
  useEffect(() => {
    setSelectedReport(null)
  }, [searchTerm, typeFilter])

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.patientName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      report.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

    const matchesType =
      typeFilter === "All" ||
      report.type === typeFilter

    return matchesSearch && matchesType
  })

  return (
    <div>
      <h2>Reports</h2>
      <p>View patient reports and medical documents.</p>

      <div className="report-controls">

        <input
          className="report-search"
          type="text"
          placeholder="Search reports..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          className="report-filter"
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
        >
          <option value="All">All Types</option>
          <option value="Lab">Lab</option>
          <option value="Clinical">Clinical</option>
        </select>

        <button
          className="clear-filters"
          onClick={() => {
            setSearchTerm("")
            setTypeFilter("All")
          }}
        >
          Clear
        </button>

      </div>


      <table>

        <thead>
          <tr>
            <th>Patient</th>
            <th>Report</th>
            <th>Type</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>


        <tbody>

          {filteredReports.length > 0 ? (

            filteredReports.map((report) => (

              <tr
                key={report.id}
                className="report-row"
                onClick={() => setSelectedReport(report)}
              >

                <td>{report.patientName}</td>

                <td>{report.name}</td>

                <td>{report.type}</td>

                <td>{report.date}</td>

                <td>{report.status}</td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="5">
                No reports found.
              </td>
            </tr>

          )}

        </tbody>

      </table>


      {selectedReport && (

        <div className="report-detail">

          <div className="report-header">

            <div>
              <h3>{selectedReport.name}</h3>
              <p>{selectedReport.patientName}</p>
            </div>

            <span className="report-id">
              {selectedReport.id}
            </span>

          </div>


          <div className="report-info">

            <div>
              <strong>Type</strong>
              <p>{selectedReport.type}</p>
            </div>

            <div>
              <strong>Date</strong>
              <p>{selectedReport.date}</p>
            </div>

            <div>
              <strong>Status</strong>
              <p>{selectedReport.status}</p>
            </div>

          </div>


          <p className="report-placeholder">
            Report document preview will be available here.
          </p>


          <button
            onClick={() => setSelectedReport(null)}
          >
            Close
          </button>

        </div>

      )}

    </div>
  )
}

export default ReportsPage