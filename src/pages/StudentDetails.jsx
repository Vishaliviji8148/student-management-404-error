import { useParams, Link } from "react-router-dom";
import NotFound from "./NotFound";

const students = [
  {
    id: 1,
    name: "vijay Kumar",
    department: "Computer Science",
    year: "2nd Year",
    email: "vijay@gmail.com"
  },
  {
    id: 2,
    name: "vino",
    department: "Information Technology",
    year: "3rd Year",
    email: "vino@gmail.com"
  },
  {
    id: 3,
    name: "sumathi",
    department: "Electronics",
    year: "1st Year",
    email: "sumathi@gmail.com"
  },
  {
    id: 4,
    name: "vishali",
    department: "Computer Science",
    year: "2nd Year",
    email: "vishali@gmail.com"
  }
];

function StudentDetails() {

  const { id } = useParams();

  const student = students.find(
    (item) => item.id === Number(id)
  );

  if (!student) {
    return <NotFound />;
  }

  return (
    <div className="details-card">

      <h1>Student Details</h1>

      <p><strong>ID:</strong> {student.id}</p>

      <p><strong>Name:</strong> {student.name}</p>

      <p><strong>Department:</strong> {student.department}</p>

      <p><strong>Year:</strong> {student.year}</p>

      <p><strong>Email:</strong> {student.email}</p>

      <Link to="/students" className="back-btn">
        Back to Students
      </Link>

    </div>
  );
}

export default StudentDetails;