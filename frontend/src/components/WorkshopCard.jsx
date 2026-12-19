
import { CalendarDays, UserRound, Users, Trash2 } from "lucide-react";
import RegisterForm from "./RegisterForm";

function WorkshopCard({ workshop, onRegister, onDelete }) {
  const availableSeats =
    workshop.totalSeats - workshop.registeredStudents.length;

  const formattedDate = new Date(workshop.date).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    }
  );

  return (
    <div className="workshop-card">
      <div className="card-header">
        <span className="workshop-tag">STUDENT WORKSHOP</span>

        <button
          className="delete-button"
          onClick={() => onDelete(workshop._id)}
          title="Delete workshop"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <h2>{workshop.workshopName}</h2>

      <p className="workshop-info">
        <UserRound size={17} />
        Trainer: {workshop.trainerName}
      </p>

      <p className="workshop-info">
        <CalendarDays size={17} />
        Date: {formattedDate}
      </p>

      <p className="workshop-info">
        <Users size={17} />
        Available Seats: {availableSeats}
      </p>

      <div className="seat-progress">
        <div
          className="seat-progress-fill"
          style={{
            width: `${(workshop.registeredStudents.length / workshop.totalSeats) * 100}%`
          }}
        />
      </div>

      <h3>
        Registered Students ({workshop.registeredStudents.length})
      </h3>

      {workshop.registeredStudents.length > 0 ? (
        <ul className="student-list">
          {workshop.registeredStudents.map((student, index) => (
            <li key={student._id || index}>
              {student.name} — {student.rollNo}
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-message">No students registered yet.</p>
      )}

      {availableSeats > 0 ? (
        <RegisterForm
          workshopId={workshop._id}
          onRegister={onRegister}
        />
      ) : (
        <p className="full-message">All seats are filled!</p>
      )}
    </div>
  );
}

export default WorkshopCard;
