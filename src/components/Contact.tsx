import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import {
  achievements,
  certifications,
  profile,
} from "../data/profile";

const Contact = () => {
  const hasGithubLink = profile.githubUrl !== "#";
  const hasLinkedinLink = profile.linkedinUrl !== "#";

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>{profile.phone}</p>
            <p>{profile.email}</p>
            <p>{profile.location}</p>
            <h4>Certifications</h4>
            {certifications.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href={profile.githubUrl}
              target={hasGithubLink ? "_blank" : undefined}
              rel={hasGithubLink ? "noreferrer" : undefined}
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href={profile.linkedinUrl}
              target={hasLinkedinLink ? "_blank" : undefined}
              rel={hasLinkedinLink ? "noreferrer" : undefined}
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <h4>Achievements</h4>
            {achievements.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by{" "}
              <span>
                {profile.firstName} {profile.lastName}
              </span>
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
