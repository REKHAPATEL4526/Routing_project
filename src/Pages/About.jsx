import Avatar from "../assets/Avatar.jpg";

function About() {
  return (
    <div className="about-container">
      <img src={Avatar} alt="Profile" className="profile-img" />

      <h2>Rekha Dangi</h2>
      <p>
        I am a Frontend Developer experienced in developing responsive and
            user-friendly web applications. Alongside frontend development, I have a 
            strong foundation in Linux systems and I am RHCSA certified. I have also
            completed several NPTEL programming courses,reflecting my commitment to 
            continuous learning and technical growth.
      </p>
    </div>
  );
}

export default About;




