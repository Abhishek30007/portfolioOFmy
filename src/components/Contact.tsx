import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { personalInfo } from "../data/portfolioData";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href={`mailto:${personalInfo.email}`} data-cursor="disable">
                {personalInfo.email}
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href={personalInfo.phoneHref} data-cursor="disable">
                {personalInfo.phone}
              </a>
            </p>
            <h4>Location</h4>
            <p>{personalInfo.location}</p>
          </div>
          <div className="contact-box">
            <h4>Profiles &amp; Coding</h4>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href={personalInfo.social.leetcode}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LeetCode (Knight · 1967) <MdArrowOutward />
            </a>
            <a
              href={personalInfo.social.codeforces}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Codeforces (Specialist · 1455) <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Full Stack Developer &amp; AI Engineer <br />{" "}
              <span>{personalInfo.fullName}</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
