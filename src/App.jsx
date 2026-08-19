import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [subreddit, setSubreddit] = useState("technology");
  const [inputSubreddit, setInputSubreddit] = useState("technology");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPosts = async (name = subreddit) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
  `https://subreddit-vibe-check-api.onrender.com/api/reddit/${encodeURIComponent(name)}`
);

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();
      setPosts(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load subreddit data.");
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [subreddit]);

  const handleSearch = () => {
    const name = inputSubreddit.trim().replace(/^r\//, "");

    if (!name) return;

    setSubreddit(name);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const positive = posts.filter(
    (post) => post.sentiment === "positive"
  ).length;

  const neutral = posts.filter(
    (post) => post.sentiment === "neutral"
  ).length;

  const negative = posts.filter(
    (post) => post.sentiment === "negative"
  ).length;

  const total = posts.length;

  const positivePercent = total
    ? Math.round((positive / total) * 100)
    : 0;

  const neutralPercent = total
    ? Math.round((neutral / total) * 100)
    : 0;

  const negativePercent = total
    ? Math.round((negative / total) * 100)
    : 0;

  const averageScore = total
    ? Math.round(
        posts.reduce((sum, post) => sum + Number(post.score || 0), 0) /
          total
      )
    : 0;

  let overallVibe = "Neutral";

  if (positivePercent > negativePercent && positivePercent >= neutralPercent) {
    overallVibe = "Positive";
  } else if (
    negativePercent > positivePercent &&
    negativePercent >= neutralPercent
  ) {
    overallVibe = "Negative";
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="logo">V</div>

          <div>
            <h1>Subreddit Vibe Check</h1>
            <p>Reddit community sentiment analyzer</p>
          </div>
        </div>

        <div className="search-box">
          <span>r/</span>

          <input
            value={inputSubreddit}
            onChange={(e) => setInputSubreddit(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="subreddit"
          />

          <button onClick={handleSearch}>Check Vibe</button>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <span className="eyebrow">CURRENT COMMUNITY</span>

            <h2>
              r/{subreddit}
            </h2>

            <p>
              See what the community is talking about and understand
              its overall sentiment.
            </p>
          </div>

          <div className="vibe-badge">
            <span>Overall Vibe</span>
            <strong>{overallVibe}</strong>
          </div>
        </section>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Analyzing community posts...</p>
          </div>
        )}

        {error && <div className="error">{error}</div>}

        {!loading && !error && (
          <>
            <section className="stats">
              <div className="stat-card">
                <span>Total Posts</span>
                <strong>{total}</strong>
                <small>Analyzed posts</small>
              </div>

              <div className="stat-card">
                <span>Average Score</span>
                <strong>{averageScore}</strong>
                <small>Average upvotes</small>
              </div>

              <div className="stat-card positive-card">
                <span>Positive</span>
                <strong>{positivePercent}%</strong>
                <small>{positive} posts</small>
              </div>

              <div className="stat-card neutral-card">
                <span>Neutral</span>
                <strong>{neutralPercent}%</strong>
                <small>{neutral} posts</small>
              </div>

              <div className="stat-card negative-card">
                <span>Negative</span>
                <strong>{negativePercent}%</strong>
                <small>{negative} posts</small>
              </div>
            </section>

            <section className="dashboard-grid">
              <div className="panel">
                <div className="panel-title">
                  <div>
                    <h3>Community Sentiment</h3>
                    <p>Overall emotional distribution</p>
                  </div>
                </div>

                <div className="sentiment-chart">
                  <div
                    className="segment positive"
                    style={{ width: `${positivePercent}%` }}
                  ></div>

                  <div
                    className="segment neutral"
                    style={{ width: `${neutralPercent}%` }}
                  ></div>

                  <div
                    className="segment negative"
                    style={{ width: `${negativePercent}%` }}
                  ></div>
                </div>

                <div className="legend">
                  <div>
                    <i className="dot positive-dot"></i>
                    <span>Positive</span>
                    <strong>{positivePercent}%</strong>
                  </div>

                  <div>
                    <i className="dot neutral-dot"></i>
                    <span>Neutral</span>
                    <strong>{neutralPercent}%</strong>
                  </div>

                  <div>
                    <i className="dot negative-dot"></i>
                    <span>Negative</span>
                    <strong>{negativePercent}%</strong>
                  </div>
                </div>
              </div>

              <div className="panel vibe-panel">
                <span className="panel-label">COMMUNITY VIBE</span>

                <div className="vibe-icon">
                  {overallVibe === "Positive"
                    ? "😊"
                    : overallVibe === "Negative"
                    ? "😕"
                    : "😐"}
                </div>

                <h3>{overallVibe}</h3>

                <p>
                  Based on the sentiment of the latest analyzed
                  community posts.
                </p>
              </div>
            </section>

            <section className="posts-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">DISCUSSIONS</span>
                  <h2>Recent Community Posts</h2>
                  <p>Posts analyzed from r/{subreddit}</p>
                </div>

                <div className="post-count">
                  {total} posts
                </div>
              </div>

              <div className="posts">
                {posts.map((post, index) => (
                  <article className="post-card" key={index}>
                    <div className="post-top">
                      <span className={`sentiment ${post.sentiment}`}>
                        {post.sentiment}
                      </span>

                      <span className="score">
                        ↑ {post.score}
                      </span>
                    </div>

                    <h3>{post.title}</h3>

                    <p className="author">
                      Posted by <strong>u/{post.author}</strong>
                    </p>

                    <a
                      href={post.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Post <span>→</span>
                    </a>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <footer>
        <p>
          Subreddit Vibe Check • Internship Project
        </p>
      </footer>
    </div>
  );
}

export default App;