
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
