import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Projects <span>&</span>
          <br /> Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* Project 1 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Zero Waste Product Marketplace</h4>
                <h5>Personal Project</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developed a full-stack web application promoting eco-friendly and 
              recycled products. Implemented features like product listing, cart system, 
              search functionality, and secure payment options using modern web technologies.
            </p>
          </div>

          {/* Project 2 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Air Quality Monitoring System</h4>
                <h5>Academic Project</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built a system to monitor and analyze air quality data using sensors 
              and data processing techniques. The project focused on real-time data 
              collection, visualization, and environmental awareness.
            </p>
          </div>

         
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI & Web Development</h4>
                <h5>Ongoing Learning</h5>
              </div>
              <h3>Present</h3>
            </div>
            <p>
              Continuously learning and building projects in Artificial Intelligence, 
              Machine Learning, and Full Stack Development. Focused on creating 
              intelligent and scalable real-world applications.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;