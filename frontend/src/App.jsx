
import { useEffect, useState } from "react";
import { GraduationCap, Sparkles, BookOpen, Users, CalendarCheck } from "lucide-react";
import API from "./services/api";
import AddWorkshop from "./components/AddWorkshop";
import WorkshopCard from "./components/WorkshopCard";
import "./App.css";

function App() {
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Fetch all workshops
  const fetchWorkshops = async () => {
    try {
      const response = await API.get("/workshops");
      setWorkshops(response.data);
    } catch (error) {
      setMessage("Unable to load workshops. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkshops();
  }, []);

  // Add workshop
  const handleAddWorkshop = async (workshopData) => {
    const response = await API.post("/workshops", workshopData);
    await fetchWorkshops();
    return response.data;
  };

  // Register student
  const handleRegister = async (workshopId, studentData) => {
    const response = await API.post(
      `/workshops/${workshopId}/register`,
      studentData
    );

    await fetchWorkshops();
    return response.data;
  };

  // Delete workshop
  const handleDelete = async (workshopId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this workshop?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/workshops/${workshopId}`);
      setMessage("Workshop deleted successfully!");
      await fetchWorkshops();
    } catch (error) {
      setMessage("Unable to delete workshop.");
    }
  };

  const totalStudents = workshops.reduce(
    (total, workshop) => total + workshop.registeredStudents.length,
    0
  );

  return (
    <div className="app-container">
      <header className="hero-section">
        <nav className="navbar">
          <div className="brand">
            <GraduationCap size={30} />
            <span>SkillSphere</span>
          </div>
          <span className="nav-label">Student Workshop Portal</span>
        </nav>

        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={15} /> LEARN. BUILD. GROW.
          </span>

          <h1>
            Discover Skills.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p>
            Explore exciting workshops, learn from expert trainers
            and take the next step in your learning journey.
          </p>
        </div>
      </header>

      <main className="main-content">
        <section className="stats-section">
          <div className="stat-card">
            <BookOpen />
            <div>
              <h3>{workshops.length}</h3>
              <p>Total Workshops</p>
            </div>
          </div>

          <div className="stat-card">
            <Users />
            <div>
              <h3>{totalStudents}</h3>
              <p>Student Registrations</p>
            </div>
          </div>

          <div className="stat-card">
            <CalendarCheck />
            <div>
              <h3>{workshops.filter(w => w.registeredStudents.length < w.totalSeats).length}</h3>
              <p>Open Workshops</p>
            </div>
          </div>
        </section>

        <section className="coordinator-section">
          <div className="section-heading">
            <span className="section-label">COORDINATOR PANEL</span>
            <h2>Create a Workshop</h2>
            <p>Add a new learning opportunity for students.</p>
          </div>

          <AddWorkshop onWorkshopAdded={handleAddWorkshop} />
        </section>

        <section className="workshops-section">
          <div className="section-heading">
            <span className="section-label">EXPLORE & REGISTER</span>
            <h2>Available Workshops</h2>
            <p>Find a workshop and reserve your seat.</p>
          </div>

          {message && <p className="app-message">{message}</p>}

          {loading ? (
            <p className="loading-message">Loading workshops...</p>
          ) : workshops.length === 0 ? (
            <div className="empty-state">
              <BookOpen size={40} />
              <h3>No workshops available yet</h3>
              <p>Ask your coordinator to create the first workshop.</p>
            </div>
          ) : (
            <div className="workshops-grid">
              {workshops.map(workshop => (
                <WorkshopCard
                  key={workshop._id}
                  workshop={workshop}
                  onRegister={handleRegister}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 SkillSphere | Student Skill & Workshop Portal</p>
        <p>Learn something new. Create something great.</p>
      </footer>
    </div>
  );
}

export default App;
