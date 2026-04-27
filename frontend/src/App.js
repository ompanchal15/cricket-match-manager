import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [match, setMatch] = useState({ team1: "", team2: "", score1: "", score2: "", status: "Upcoming" });
  const [matches, setMatches] = useState([]);
  const [liveMatches, setLiveMatches] = useState([]);
  const [activeTab, setActiveTab] = useState("user");

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  const loadMatches = async () => {
    const res = await axios.get(`${API_URL}/matches`);
    setMatches(res.data.data);
  };

  const loadLiveMatches = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/live-matches`);
      setLiveMatches(res.data || []);
    } catch (error) {
      console.error("Failed to load live matches");
    }
  };

  useEffect(() => {
    loadMatches();
    loadLiveMatches();
  }, []);

  const addMatch = async (e) => {
    e.preventDefault();

    if (!match.team1.trim() || !match.team2.trim()) return;

    await axios.post(`${API_URL}/matches`, match);
    setMatch({ team1: "", team2: "", score1: "", score2: "", status: "Upcoming" });
    loadMatches();
  };

  const deleteMatch = async (id) => {
    await axios.delete(`${API_URL}/matches/${id}`);
    loadMatches();
  };

  const updateMatch = async (id, updatedMatch) => {
    await axios.put(`${API_URL}/matches/${id}`, updatedMatch);
    loadMatches();
  };

  const handleEdit = (m) => {
    const newTeam1 = prompt("Enter new Team 1:", m.team1);
    const newTeam2 = prompt("Enter new Team 2:", m.team2);
    const newScore1 = prompt("Enter new Score 1:", m.score1);
    const newScore2 = prompt("Enter new Score 2:", m.score2);
    const newStatus = prompt("Enter new Status (Upcoming/Live/Completed):", m.status);

    if (newTeam1 && newTeam2) {
      updateMatch(m._id, {
        team1: newTeam1,
        team2: newTeam2,
        score1: newScore1 || m.score1,
        score2: newScore2 || m.score2,
        status: newStatus || m.status,
      });
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="app-eyebrow">Live Cricket Tracker</p>
          <h1>Cricket Match Manager</h1>
          <p className="app-subtitle">Add, update, and organize match details with a clean dashboard. View live international matches.</p>
        </div>
      </header>

      <main className="app-content">
        <section className="panel panel-form">
          <h2>New Match</h2>
          <form onSubmit={addMatch} className="match-form">
            <div className="field-row">
              <label>
                Team 1
                <input
                  value={match.team1}
                  onChange={(e) => setMatch({ ...match, team1: e.target.value })}
                  placeholder="Enter first team"
                  required
                />
              </label>
              <label>
                Team 2
                <input
                  value={match.team2}
                  onChange={(e) => setMatch({ ...match, team2: e.target.value })}
                  placeholder="Enter second team"
                  required
                />
              </label>
            </div>
            <div className="field-row">
              <label>
                Score 1
                <input
                  value={match.score1}
                  onChange={(e) => setMatch({ ...match, score1: e.target.value })}
                  placeholder="150/5"
                />
              </label>
              <label>
                Score 2
                <input
                  value={match.score2}
                  onChange={(e) => setMatch({ ...match, score2: e.target.value })}
                  placeholder="120/8"
                />
              </label>
            </div>
            <div className="field-row field-row--single">
              <label>
                Match Status
                <select
                  value={match.status}
                  onChange={(e) => setMatch({ ...match, status: e.target.value })}
                >
                  <option value="Upcoming">Upcoming</option>
                  <option value="Live">Live</option>
                  <option value="Completed">Completed</option>
                </select>
              </label>
            </div>
            <button type="submit" className="primary-button">Add Match</button>
          </form>
        </section>

        <section className="panel panel-list">
          <div className="panel-header">
            <h2>Matches</h2>
            <div className="tab-switcher">
              <button
                className={`tab-button ${activeTab === "user" ? "active" : ""}`}
                onClick={() => setActiveTab("user")}
              >
                My Matches ({matches.length})
              </button>
              <button
                className={`tab-button ${activeTab === "live" ? "active" : ""}`}
                onClick={() => setActiveTab("live")}
              >
                Live Matches ({liveMatches.length})
              </button>
            </div>
          </div>

          {activeTab === "user" ? (
            matches.length === 0 ? (
              <div className="empty-state">No matches yet. Add a match to get started.</div>
            ) : (
              <div className="match-grid">
                {matches.map((m) => (
                  <article className="match-card" key={m._id}>
                    <div className="match-card__top">
                      <div>
                        <p className="match-teams">{m.team1} vs {m.team2}</p>
                        <p className="match-date">{new Date(m.date).toLocaleDateString()}</p>
                      </div>
                      <span className={`status-pill status-pill--${m.status.toLowerCase()}`}>{m.status}</span>
                    </div>

                    <div className="match-score">
                      <span>{m.score1 || "-"}</span>
                      <span className="divider">–</span>
                      <span>{m.score2 || "-"}</span>
                    </div>

                    <div className="match-actions">
                      <button className="secondary-button" onClick={() => handleEdit(m)}>
                        Edit
                      </button>
                      <button className="danger-button" onClick={() => deleteMatch(m._id)}>
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )
          ) : (
            liveMatches.length === 0 ? (
              <div className="empty-state">No live matches available right now.</div>
            ) : (
              <div className="match-grid">
                {liveMatches.map((m, index) => (
                  <article className="match-card" key={index}>
                    <div className="match-card__top">
                      <div>
                        <p className="match-teams">{m.team1} vs {m.team2}</p>
                        <p className="match-date">{m.series || "International"}</p>
                      </div>
                      <span className="status-pill status-pill--live">Live</span>
                    </div>

                    <div className="match-score">
                      <span>{m.score1 || "-"}</span>
                      <span className="divider">–</span>
                      <span>{m.score2 || "-"}</span>
                    </div>

                    <div className="match-info">
                      <p>{m.status || "Match in progress"}</p>
                    </div>
                  </article>
                ))}
              </div>
            )
          )}
        </section>
      </main>
    </div>
  );
}

export default App;


