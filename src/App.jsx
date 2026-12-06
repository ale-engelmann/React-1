import reactImg from "./assets/react-core-concepts.png";
import componentsImg from "./assets/components.png";
import configImg from "./assets/config.png";
import jsx_ui from "./assets/jsx-ui.png";

const reactDescriptions = ["Fundamental", "Crucial", "Core"];
function genRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

function Header() {
  const description = reactDescriptions[genRandomInt(2)];
  return (
    <header>
      <img src={reactImg} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {description} React concepts you will need for almost any app you are
        going to build! {1 + 1}
      </p>
    </header>
  );
}

function CoreConcept(props) {
  return (
    <li>
      <img src={props.img} alt={props.title} />
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </li>
  );
}

function App() {
  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core concepts</h2>
          <ul>
            <CoreConcept
              title="Components 1"
              description="The core UI building block hardcode 3"
              img={componentsImg}
            />
            <CoreConcept
              title="Components 2"
              description="The core UI building block hardcode 2"
              img={configImg}
            />
            <CoreConcept
              title="Components 3"
              description="The core UI building block hardcode 4"
              img={jsx_ui}
            />
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
