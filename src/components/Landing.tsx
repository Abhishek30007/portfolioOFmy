import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { personalInfo, roleProfiles } from "../data/portfolioData";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {personalInfo.firstName}
              <br />
              <span>{personalInfo.lastName}</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>I work as a</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">
                {roleProfiles.fullstack.headlineTop}
              </div>
              <div className="landing-h2-2">{roleProfiles.ai.headlineTop}</div>
            </h2>
            <h2>
              <div className="landing-h2-info">
                {roleProfiles.fullstack.headlineBottom}
              </div>
              <div className="landing-h2-info-1">
                {roleProfiles.ai.headlineBottom}
              </div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
