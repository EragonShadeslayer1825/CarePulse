function PatientRow({ patient, onSelect }) {
  return (
    <tr 
    className="patient-row"
    onClick={() => onSelect(patient)}>
      <td>
          {patient.name}
      </td>
      <td>{patient.age}</td>
      <td>{patient.condition}</td>
      <td>{patient.issue}</td>
      <td>
  <span className={`priority-badge ${patient.priority.toLowerCase()}`}>
    {patient.priority}
  </span>
</td>
    </tr>
  )
}

export default PatientRow