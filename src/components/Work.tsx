import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    num: "01",
    name: "React Movie Hub",
    category: "Movie Discovery App",
    tools: "React.js, Vite, Context API, TMDB API, CSS3",
    description: "Built TMDB API integration, global state favorites with localStorage, and live search filtering."
  },
  {
    num: "02",
    name: "Redux Toolkit Todo",
    category: "Task Management App",
    tools: "React.js, Redux Toolkit, Tailwind CSS",
    description: "Designed Redux slice state, useSelector/useDispatch synchronization, and Tailwind responsive layout."
  },
  {
    num: "03",
    name: "Currency Converter",
    category: "Exchange Rate Tool",
    tools: "React.js, Custom Hooks, REST API",
    description: "Extracted live API fetching into useCurrencyInfo custom hook. Developed real-time input sync logic."
  },
  {
    num: "04",
    name: "Creative Agency UI",
    category: "Scroll-Triggered Page",
    tools: "JavaScript, HTML5, CSS3, Intersection Observer",
    description: "Engineered responsive scroll-reveal animations across 40+ DOM event handlers without a framework."
  },
  {
    num: "05",
    name: "eCommerce Storefront",
    category: "Responsive Storefront",
    tools: "JavaScript, HTML5, CSS3, DOM Manipulation",
    description: "Implemented nav toggles, lazy loading, forms validation, and cookie banner via direct DOM."
  }
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.num}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <p className="work-project-desc" style={{ marginTop: "12px", fontSize: "14px", color: "#adacac", lineHeight: "1.4" }}>
                  {project.description}
                </p>
              </div>
              <WorkImage image="/images/placeholder.webp" alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
