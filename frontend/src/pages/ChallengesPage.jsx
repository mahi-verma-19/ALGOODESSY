import { useEffect, useState } from "react";
import NavbarStudent from "../components/NavbarStudent";

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [showTerms, setShowTerms] = useState(false);

  useEffect(() => {
    const fetchChallenges = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/challenges");
        const data = await res.json();
        if (res.ok) setChallenges(data);
        else setError(data.message || "Failed to fetch challenges");
      } catch (err) {
        console.error(err);
        setError("Server error. Try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchChallenges();
  }, []);

  const handleStartClick = (challenge) => {
    setSelectedChallenge(challenge);
    setShowTerms(true);
  };

  const handleAcceptTerms = () => {
    setShowTerms(false);
    const duration = selectedChallenge?.durationMinutes || 15; // default 15 min
    window.open(`/challenge/${selectedChallenge._id}/editor?duration=${duration}`, "_blank");
  };

  return (
    <div>
      <NavbarStudent />
      <div className="dashboard-container">
        <h1>Challenges</h1>
        <p>Here you can view and attempt all your coding challenges.</p>

        {loading && <p>⏳ Loading challenges...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && challenges.length === 0 && <p>No challenges available yet.</p>}

        <div className="challenges-list">
          {challenges.map((ch) => (
            <div key={ch._id} className="challenge-card">
              <h2>{ch.title}</h2>
              <p>{ch.description.substring(0, 100)}...</p>
              <p><strong>Difficulty:</strong> {ch.difficulty}</p>
              <p><strong>Start Time:</strong> {new Date(ch.startTime).toLocaleString()}</p>
              <button onClick={() => handleStartClick(ch)}>🚀 Start Challenge</button>
            </div>
          ))}
        </div>
      </div>

      {/* Terms & Conditions Modal */}
      {showTerms && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>📜 Terms & Conditions</h2>
            <ul>
              <li>Complete the challenge within the given time.</li>
              <li>No plagiarism.</li>
              <li>Final submission will be evaluated.</li>
              <li>Ranking depends on efficiency and correctness.</li>
            </ul>
            <div className="modal-actions">
              <button onClick={() => setShowTerms(false)}>Cancel</button>
              <button onClick={handleAcceptTerms}>I Agree & Start</button>
            </div>
          </div>
        </div>
      )}

      {/* Styles */}
      <style>{`
        .dashboard-container {
          padding: 20px;
        }
        .challenges-list {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
        }
        .challenge-card {
          background: #f9f9f9;
          padding: 15px;
          border-radius: 8px;
          width: 250px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }
        .challenge-card button {
          margin-top: 10px;
          padding: 6px 12px;
          border: none;
          border-radius: 5px;
          background-color: #007bff;
          color: white;
          cursor: pointer;
        }
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        .modal {
          background: white;
          padding: 25px;
          border-radius: 12px;
          max-width: 600px;
          width: 100%;
        }
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 15px;
        }
        .modal-actions button {
          padding: 6px 12px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }
        .modal-actions button:first-child { background-color: #ccc; color: black; }
        .modal-actions button:last-child { background-color: #007bff; color: white; }
      `}</style>
    </div>
  );
}
