import "../styles/Projects.scss";

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <div className="project-cards">
        <div className="card">
          <h3>Smart ID Portal</h3>
          <p>
            A digital platform for South African citizens to apply
            and track Smart ID applications online.
          </p>
        </div>

        <div className="card">
          <h3>eLibraryLog System</h3>
          <p>
            Library management system for managing books,
            students and borrowing records.
          </p>
        </div>

        <div className="card">
          <h3>Library Management System</h3>
          <p>
            Full-stack application for handling library
            operations and inventory management.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
