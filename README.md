# Ex05 Image Carousel
## Date:08-12-2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
### App.jsx:
```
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
```

### Carousel.jsx:
```

import { useState, useEffect, useRef } from "react";
import "./Carousel.css";

const images = [
  {
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    title: "Explore the Beauty",
    description: "Discover breathtaking landscapes around the world."
  },
  {
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    title: "Nature's Escape",
    description: "Find peace in the beauty of nature."
  },
  {
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
    title: "Beyond the Horizon",
    description: "Every journey begins with a beautiful view."
  },
  {
    url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200",
    title: "Golden Moments",
    description: "Experience the magic of every sunrise."
  },
  {
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
    title: "Into the Wild",
    description: "Let nature inspire your next adventure."
  }
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const touchStart = useRef(0);
  const carouselRef = useRef(null);

  const nextImage = () => {
    setCurrentIndex((index) => (index + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentIndex(
      (index) => (index - 1 + images.length) % images.length
    );
  };

  const goToImage = (index) => {
    setCurrentIndex(index);
  };

  // Automatic image rotation
  useEffect(() => {
    if (!isPlaying || isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((index) => (index + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPlaying, isHovered]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") nextImage();
      if (event.key === "ArrowLeft") previousImage();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Fullscreen viewing
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      carouselRef.current?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  // Mobile swipe navigation
  const handleTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    const touchEnd = event.changedTouches[0].clientX;
    const difference = touchStart.current - touchEnd;

    if (Math.abs(difference) > 50) {
      difference > 0 ? nextImage() : previousImage();
    }
  };

  return (
    <section
      className="carousel-container"
      ref={carouselRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="carousel-image-wrapper">

        <img
          src={images[currentIndex].url}
          alt={images[currentIndex].title}
          className="carousel-image"
          key={currentIndex}
        />

        <div className="image-overlay">
          <div className="top-controls">
            <span className="image-number">
              {String(currentIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>

            <button
              className="fullscreen-button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              title="Fullscreen"
            >
              ⛶
            </button>
          </div>

          <div className="image-caption">
            <span className="caption-label">DISCOVER THE WORLD</span>
            <h2>{images[currentIndex].title}</h2>
            <p>{images[currentIndex].description}</p>
          </div>
        </div>

        <button
          className="carousel-arrow previous"
          onClick={previousImage}
          aria-label="Previous image"
        >
          &#10094;
        </button>

        <button
          className="carousel-arrow next"
          onClick={nextImage}
          aria-label="Next image"
        >
          &#10095;
        </button>

        <div className="progress-track">
          <div
            key={`${currentIndex}-${isPlaying}-${isHovered}`}
            className={`progress-fill ${
              isPlaying && !isHovered ? "progress-running" : ""
            }`}
          />
        </div>
      </div>

      <div className="carousel-bottom">

        <div className="carousel-controls">
          <button
            className="play-button"
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? "Ⅱ" : "▶"}
          </button>

          <div className="carousel-dots">
            {images.map((image, index) => (
              <button
                key={index}
                className={`dot ${
                  currentIndex === index ? "active" : ""
                }`}
                onClick={() => goToImage(index)}
                aria-label={`Go to ${image.title}`}
              />
            ))}
          </div>
        </div>

        <span className="carousel-status">
          {isPlaying ? "AUTO PLAY" : "PAUSED"} · 3 SEC
        </span>
      </div>

      <div className="thumbnail-gallery">
        {images.map((image, index) => (
          <button
            key={index}
            className={`thumbnail ${
              currentIndex === index ? "selected" : ""
            }`}
            onClick={() => goToImage(index)}
            aria-label={`View ${image.title}`}
          >
            <img src={image.url} alt={image.title} />
          </button>
        ))}
      </div>

    </section>
  );
}

export default Carousel;
```

### App.css:
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.app-container {
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 25px 15px 15px;
  color: white;
  font-family: "Segoe UI", Arial, sans-serif;
  background:
    radial-gradient(circle at 10% 15%, #ff78a8 0%, transparent 30%),
    radial-gradient(circle at 90% 20%, #9c65ff 0%, transparent 32%),
    radial-gradient(circle at 50% 100%, #ff9b65 0%, transparent 40%),
    linear-gradient(135deg, #35105f, #762b91, #c43c83);
  background-attachment: fixed;
}

.main-header {
  text-align: center;
  margin-bottom: 20px;
}

.main-header h1 {
  font-size: clamp(40px, 5vw, 56px);
  font-weight: 900;
  letter-spacing: 9px;
  background: linear-gradient(
    100deg,
    #fff4a8,
    #ffffff,
    #ffb9e6
  );
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  filter: drop-shadow(0 5px 15px rgba(255, 170, 220, 0.35));
}

.main-header p {
  margin-top: 7px;
  font-size: 11px;
  letter-spacing: 4px;
  color: #ffe0f1;
}

.main-content {
  width: 100%;
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.main-footer {
  text-align: center;
  color: #ffe0f1;
  font-size: 11px;
  line-height: 1.8;
  margin-top: 18px;
}

.main-footer strong {
  color: #fff5b8;
}

@media (max-height: 650px) {
  .app-container {
    padding-top: 10px;
    padding-bottom: 8px;
  }

  .main-header {
    margin-bottom: 5px;
  }

  .main-footer {
    margin-top: 5px;
  }
}
```

### Carousel.css:
```

.carousel-container {
  width: min(850px, 92vw);
  padding: 14px;
  border-radius: 27px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.25),
    rgba(255, 210, 240, 0.10)
  );
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow:
    0 25px 70px rgba(42, 5, 65, 0.35),
    0 0 35px rgba(255, 143, 210, 0.2);
  backdrop-filter: blur(18px);
}

.carousel-image-wrapper {
  height: min(420px, 48vh);
  min-height: 260px;
  position: relative;
  overflow: hidden;
  border-radius: 19px;
  background: #572b78;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  animation: imageReveal 0.7s ease;
}

@keyframes imageReveal {
  from {
    opacity: 0.5;
    transform: scale(1.06);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.image-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 25px;
  background: linear-gradient(
    to bottom,
    rgba(43, 8, 65, 0.3),
    transparent 35%,
    rgba(35, 5, 48, 0.8)
  );
  pointer-events: none;
}

.top-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.image-number {
  padding: 9px 15px;
  border-radius: 20px;
  color: white;
  background: rgba(180, 75, 160, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.3);
  font-size: 12px;
  letter-spacing: 2px;
}

.fullscreen-button {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: rgba(180, 75, 160, 0.65);
  color: white;
  font-size: 22px;
  cursor: pointer;
  pointer-events: auto;
}

.image-caption {
  color: white;
  max-width: 550px;
}

.caption-label {
  color: #ffd1e9;
  font-size: 10px;
  letter-spacing: 3px;
}

.image-caption h2 {
  font-size: clamp(25px, 4vw, 43px);
  margin: 9px 0;
  font-weight: 800;
  text-shadow: 0 3px 15px rgba(0, 0, 0, 0.4);
}

.image-caption p {
  font-size: 14px;
  color: #ffe7f5;
  line-height: 1.6;
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 47px;
  height: 47px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  color: white;
  background: linear-gradient(135deg, #ff70a6, #a45cff);
  box-shadow: 0 5px 20px rgba(190, 80, 220, 0.4);
  font-size: 17px;
  cursor: pointer;
  transition: 0.25s ease;
}

.carousel-arrow:hover {
  background: linear-gradient(135deg, #ff9b70, #ff56b5);
  transform: translateY(-50%) scale(1.12);
}

.previous {
  left: 17px;
}

.next {
  right: 17px;
}

.progress-track {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 4px;
  background: rgba(255, 255, 255, 0.25);
}

.progress-fill {
  height: 100%;
  width: 0;
  background: linear-gradient(90deg, #ffbd73, #ff56b5, #a45cff);
}

.progress-running {
  animation: progress 3s linear forwards;
}

@keyframes progress {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}

.carousel-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 7px;
}

.carousel-controls {
  display: flex;
  align-items: center;
  gap: 16px;
}

.play-button {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff70a6, #a45cff);
  color: white;
  cursor: pointer;
  font-size: 13px;
  box-shadow: 0 4px 12px rgba(190, 80, 220, 0.35);
}

.carousel-dots {
  display: flex;
  align-items: center;
  gap: 9px;
}

.dot {
  width: 9px;
  height: 9px;
  border: none;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  transition: 0.3s ease;
}

.dot.active {
  width: 29px;
  background: linear-gradient(90deg, #ffbd73, #ff75bd);
  box-shadow: 0 0 14px rgba(255, 150, 205, 0.8);
}

.carousel-status {
  color: #fff0fa;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.thumbnail-gallery {
  display: flex;
  justify-content: center;
  gap: 11px;
  padding: 3px 0 5px;
}

.thumbnail {
  width: 85px;
  height: 53px;
  padding: 3px;
  border: 2px solid transparent;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.18);
  cursor: pointer;
  overflow: hidden;
  opacity: 0.65;
  transition: 0.25s ease;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 6px;
}

.thumbnail:hover {
  opacity: 1;
  transform: translateY(-3px);
}

.thumbnail.selected {
  opacity: 1;
  border-color: #ffb5db;
  box-shadow: 0 0 14px rgba(255, 150, 205, 0.65);
}

.carousel-container:fullscreen {
  width: 100%;
  height: 100%;
  padding: 25px;
  border-radius: 0;
  background: linear-gradient(135deg, #35105f, #c43c83);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.carousel-container:fullscreen .carousel-image-wrapper {
  height: 75vh;
}

@media (max-width: 600px) {
  .carousel-container {
    padding: 9px;
    border-radius: 19px;
  }

  .carousel-image-wrapper {
    min-height: 280px;
    height: 42vh;
  }

  .image-overlay {
    padding: 17px;
  }

  .carousel-arrow {
    width: 37px;
    height: 37px;
  }

  .thumbnail {
    width: 57px;
    height: 42px;
  }

  .thumbnail-gallery {
    gap: 6px;
  }

  .carousel-status {
    font-size: 8px;
  }
}
```

### index.css:
```

html,
body,
#root {
  width: 100%;
  min-width: 320px;
  min-height: 100%;
  margin: 0;
}

body {
  font-family: "Segoe UI", Arial, sans-serif;
}

button {
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}

button:focus-visible {
  outline: 2px solid #bca8ff;
  outline-offset: 3px;
}
```

### main.jsx:
```
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

## OUTPUT
![Output 1](src/screenshot/1.jpeg)
![Output 2](src/screenshot/2.jpeg)
![Output 3](src/screenshot/3.jpeg)
![Output 4](src/screenshot/4.jpeg)
![Output 5](src/screenshot/5.jpeg)

## RESULT
The program for creating Image Carousel using React is executed successfully.