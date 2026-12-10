import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I’m Abhishek Kumar, a B.Tech CSE undergraduate at BIT Mesra (2023–2027)
          building production software as a Full Stack Developer and AI Engineer.
          From React, Next.js, TypeScript, Node.js, and FastAPI systems to
          sub-600ms LangGraph Voice Agents and Hybrid RAG pipelines, I ship
          scalable, tested, high-impact products—backed by 1,000+ DSA problems
          (LeetCode Knight 1967, Top 5%).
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
