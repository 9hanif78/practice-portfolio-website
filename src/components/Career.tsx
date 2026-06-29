import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>JavaScript Fundamentals & Practice</h4>
                <h5>Self-Directed Coder</h5>
              </div>
              <h3>2023 - 2024</h3>
            </div>
            <p>
              Sharpened core programming and JavaScript fundamentals by solving 250+ practice problems covering ES6+, closures, asynchronous programming, and advanced array/object methods.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.S. in Computer Science</h4>
                <h5>Gomal University</h5>
              </div>
              <h3>2024 - 2028</h3>
            </div>
            <p>
              Acquiring theoretical foundations in software development. Relevant coursework includes Object-Oriented Programming (OOP), Software Engineering, and Operating Systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer React + JS</h4>
                <h5>Personal Projects & Open Source</h5>
              </div>
              <h3>PRESENT</h3>
            </div>
            <p>
              Designing and building modular, responsive frontend applications with React.js, Redux Toolkit, and REST API integration, owning features from UI mockup to state flow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
