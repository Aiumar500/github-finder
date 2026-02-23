function ProfileCard({ user }) {
  return (
    <div className="bg-white shadow-lg p-6 rounded mt-6 text-center w-80">
      <img
        src={user.avatar_url}
        alt="avatar"
        className="w-24 h-24 rounded-full mx-auto"
      />
      <h2 className="text-xl font-semibold mt-4">
        {user.name}
      </h2>
      <p className="text-gray-600">{user.bio}</p>

      <div className="mt-4">
        <p>Followers: {user.followers}</p>
        <p>Following: {user.following}</p>
        <p>Repos: {user.public_repos}</p>
      </div>
    </div>
  );
}

export default ProfileCard;