import './About.scss'

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">About me</h2>
        <p>
          I’m Alejandro Cruz-Garcia, a software engineer and solo game developer
          based in the San Francisco Bay Area.
        </p>
        <p>
          I like working out what a program needs to remember. In Cursed Knight,
          my first released game, I had to make sure upgrading one card left
          every other copy untouched. In GameSmith, I built a way for writers
          to revisit a choice without losing the story they’d already written.
        </p>
        <p>
          I also led an eight-person team building Switch-It-Up. I worked on
          the APIs behind search and messaging and deployed the marketplace on AWS.
        </p>
      </div>
      <div className="about__background">
        <h3>Education</h3>
        <p>B.S. in Computer Science · San Francisco State University</p>
        <p>A.S. in Computer Science · Napa Valley College</p>

        <h3>Experience</h3>
        <p>
          As a Data Structures learning assistant at San Francisco State,
          I helped students work through recursion, trees and graphs in labs
          and office hours.
        </p>
        <p>
          I work at Chipotle Mexican Grill. I advanced from crew
          member to service leader, where I trained at least 30 employees ranging from crew to service leaders.
        </p>

        <h3>Technical skills</h3>
        <p><strong>Gameplay</strong> · Unity 6, C#, ScriptableObjects, uGUI</p>
        <p><strong>Full stack</strong> · React, JavaScript, Node.js, Express, Python, FastAPI, MySQL, SQLite</p>
        <p><strong>Systems and tools</strong> · C, C++, Linux, Git, AWS EC2, NGINX</p>
      </div>
    </section>
  )
}

export default About
