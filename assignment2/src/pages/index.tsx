import React from "react";
import Section from "@/components/section";

export default function Home() {
  return (
    <main className="main">
        <Section title="Welcome to TeachTeam" className ="hero-section"> 

          <div className="hero-content">
            <h2 className="hero-subtitle">Connecting Qualified Tutors with Academic Courses </h2>
            <p className="hero-description"> TeachTeam streamlines the process of hiring tutors by facilitating robust interactions 
              between tutor applicants and lecturers.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary"> Apply as Tutor</button>
              <button className="btn btn-secondary"> Lecturer Portal</button>
            </div>
          </div>
        </Section>

        <div className="features-grid">
          <Section title="For Tutors" className="feature-card">
            <p>Apply for tutor roles for available courses. List your credentials, skills and availability.</p>
            <button className="btn btn-text">Learn More →</button>
          </Section>

          <Section title="For Lecturers" className="feature-card">
            <p>Review applicants, view their skills and credentials, select candidates.</p>
            <button className="btn btn-text">Learn More →</button>
          </Section>

          <Section title="How It Works" className="process-section">
            <div className="process-steps">
              <div className="process-step"> 
                <div className="step-number">1</div>
                <h3>Create an Account</h3>
                <p>Sign up as atutor or lecturer to access the platform.</p>
              </div>

              <div className="process-step"> 
                <div className="step-number">2</div>
                <h3>Complete Your Profile</h3>
                <p>Add your skills, academic credentials, and availability.</p>
              </div>

              <div className="process-step"> 
                <div className="step-number">3</div>
                <h3>Apply or Review</h3>
                <p>Apply for courses or review applicant profiles.</p>
              </div>
            </div>
          </Section>
        </div>
    </main>
  );
}
