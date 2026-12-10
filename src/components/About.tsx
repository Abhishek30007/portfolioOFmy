import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Hey, I’m Abhishek — a Computer Science undergrad at BIT Mesra
          (2023–2027) who loves turning ideas into fast web products and
          practical AI systems. At FocusFlow, I shipped React, TypeScript &amp;
          Node.js features, JWT auth for 1,000+ users, and 25+ Playwright E2E
          suites. On the AI side, I build sub-600ms LangGraph voice agents and
          Hybrid RAG search with Qdrant &amp; Gemini — alongside 1,000+ DSA
          problems.
        </p>
        <div className="about-ats-metrics">
          <div className="about-metric-pill">
            <span>Roles</span>
            <strong>Full Stack Developer · AI Engineer</strong>
          </div>
          <div className="about-metric-pill">
            <span>Competitive Coding</span>
            <strong>1,000+ DSA · LC Knight 1967 · CF Specialist 1455</strong>
          </div>
          <div className="about-metric-pill">
            <span>Leadership</span>
            <strong>Tech Lead (30+ Engineers) · BITOTSAV (5,000+ Users)</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
