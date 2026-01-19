import Card from "../Components/Card";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      <div className="hero">
        <h1>Hi, I’m Rekha Dangi </h1>
        <p>Frontend Developer | Building modern and reusable web apps</p>
        <div>
          <Link to="/about" className="btn btn-primary">About Me</Link>
          <Link to="/contact" className="btn btn-outline">Contact</Link>
        </div>
      </div>

      
      <div className="card-container">
        <Card title="React" description="Component-based UI, Hooks, Routing" />
        <Card title="JavaScript" description="ES6+, DOM, Logic building" />
        <Card title="HTML & CSS" description="Semantic HTML and responsive layouts" />
        <Card title="Linux" description="Familiar with Linux commands, file system navigation, 
        and basic terminal usage." />
      </div>
    </div>
  );
}

export default Home;



