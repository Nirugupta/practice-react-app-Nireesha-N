const ProfileCard = ({ name, age, bio }) => {
  //destructing props object
  return (
    <div className="profile-card">
      <h2>{name}</h2>
      <p>
        <strong>Age:</strong> {age}
      </p>
      <p>
        <strong>Bio:</strong> {bio}
      </p>
    </div>
  );
};
export default ProfileCard;
