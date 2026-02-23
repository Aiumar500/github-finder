import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const fetchUser = async () => {
    if (!username) return;

    setLoading(true);
    setError("");
    setUserData(null);
    setRepos([]);

    try {
      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) {
        throw new Error("User not found");
      }

      const data = await response.json();
      setUserData(data);

      const repoResponse = await fetch(data.repos_url);
      const repoData = await repoResponse.json();
      setRepos(repoData.slice(0, 5)); // show only 5 repos
    } catch (err) {
      setError(err.message);
    }

    setLoading(false);
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center p-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      <div className="flex justify-between w-full max-w-md mb-6">
        <h1 className="text-3xl font-bold">GitHub Finder 🔍</h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-1 border rounded"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      {/* Search */}
      <div className="flex gap-2 mb-6 w-full max-w-md">
        <input
          type="text"
          placeholder="Enter GitHub username..."
          className="flex-1 px-4 py-2 border rounded-lg text-black"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button
          onClick={fetchUser}
          className="bg-black text-white px-4 py-2 rounded-lg hover:opacity-80"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Error */}
      {error && <p className="text-red-500">{error}</p>}

      {/* User Card */}
      {userData && (
        <div className="bg-white text-black shadow-xl rounded-xl p-6 w-full max-w-md">
          <img
            src={userData.avatar_url}
            alt="avatar"
            className="w-24 h-24 rounded-full mx-auto mb-4"
          />

          <h2 className="text-xl font-bold text-center">
            {userData.name || userData.login}
          </h2>

          <p className="text-gray-600 text-center mb-4">
            {userData.bio}
          </p>

          <div className="flex justify-between text-sm mb-4">
            <span>Repos: {userData.public_repos}</span>
            <span>Followers: {userData.followers}</span>
            <span>Following: {userData.following}</span>
          </div>

          <h3 className="font-semibold mb-2">Top Repositories</h3>
          <ul className="space-y-2">
            {repos.map((repo) => (
              <li
                key={repo.id}
                className="p-2 bg-gray-100 rounded hover:bg-gray-200"
              >
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-blue-600"
                >
                  {repo.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;