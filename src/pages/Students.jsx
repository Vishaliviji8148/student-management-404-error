import { Link } from "react-router-dom";

const students = [
  {
    id: 1,
    name: "vijay kumar",
    department: "Computer Science",
    year: "2nd Year"
  },
  {
    id: 2,
    name: "vino",
    department: "Information Technology",
    year: "3rd Year"
  },
  {
    id: 3,
    name: "sumathi",
    department: "Electronics",
    year: "1st Year"
  },
  {
    id: 4,
    name: "vishali",
    department: "Computer Science",
    year: "2nd Year"
  }
];

function Students() {
  return (
    <div>

      <h1>Students</h1>

      <p className="subtitle">
        Manage all registered students.
      </p>

      <div className="table-container">

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Year</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {students.map((student) => (

              <tr key={student.id}>

                <td>{student.id}</td>

                <td>{student.name}</td>

                <td>{student.department}</td>

                <td>{student.year}</td>

                <td>
                  <Link
                    to={`/students/${student.id}`}
                    className="view-btn"
                  >
                    View Details
                  </Link>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Students;