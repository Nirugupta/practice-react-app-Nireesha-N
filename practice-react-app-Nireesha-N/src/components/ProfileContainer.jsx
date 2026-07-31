import ProfileCard from "./ProfileCard";

function ProfileContainer() {
  return (
    <div className="profile-container">
      <h2>User Profiles</h2>

      <ProfileCard
        name="Anu Johnson"
        age={28}
        bio="Software developer who loves open-source projects and coffee."
      />

      <ProfileCard
        name="Samantha Ruthu"
        age={34}
        bio="UX Designer passionate about accessible web design."
      />

      <ProfileCard
        name="Joshi Mayer"
        age={22}
        bio="Computer Science student interested in AI and machine learning."
      />
    </div>
  );
}

export default ProfileContainer;
