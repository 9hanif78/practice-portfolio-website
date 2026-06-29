import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              HANIF
              <br />
              <span>KHAN</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>A Creative</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">React + JS</div>
              <div className="landing-h2-2">Developer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Developer</div>
              <div className="landing-h2-info-1">React + JS</div>
            </h2>
            <h3 className="landing-info-sub" style={{ fontSize: "16px", fontWeight: "300", letterSpacing: "1px", color: "var(--accentColor)", marginTop: "10px" }}>
              Creative Frontend Developer
            </h3>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
