import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Zero Waste Product Marketplace",
    category: "Full Stack Web Application",
    tools: "React.js, Node.js, MongoDB, Tailwind CSS",
    image: "/images/zerowaste.png", // ✅ YOUR IMAGE ADDED
    link: "https://github.com/your-username/zero-waste-marketplace",
  },
  {
    title: "Air Quality Monitoring System",
    category: "IoT + Data Analysis",
    tools: "Python, Sensors, Data Visualization",
    image: "/images/Environment.png",
    link: "https://github.com/your-username/air-quality-system",
  },
  {
    title: "Portfolio Website",
    category: "Personal Project",
    tools: "React.js, TypeScript, CSS",
    image: "/images/image.png",
    link: "https://github.com/your-username/portfolio",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>

        <div className="carousel-wrapper">

          {/* LEFT ARROW */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>

          {/* RIGHT ARROW */}
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* SLIDES */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">

                    {/* TEXT */}
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>

                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>

                        <div className="carousel-tools">
                          <span className="tools-label">
                            Technologies Used
                          </span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>

                    {/* IMAGE */}
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DOTS */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                data-cursor="disable"
              />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Work;