
import Carousel from "./Carousel";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header className="main-header">
        <h1>VISTARA</h1>
        <p>EVERY IMAGE TELLS A STORY</p>
      </header>

      <main className="main-content">
        <Carousel />
      </main>

      <footer className="main-footer">
        <p><strong>Name:</strong> Priyadharshini P</p>
        <p><strong>Register No:</strong> 212224040252</p>
      </footer>
    </div>
  );
}

export default App;
