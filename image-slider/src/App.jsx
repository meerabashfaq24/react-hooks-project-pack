import { useState } from "react";

const images = [
  "https://picsum.photos/id/1015/800/500",
  "https://picsum.photos/id/1016/800/500",
  "https://picsum.photos/id/1018/800/500",
  "https://picsum.photos/id/1025/800/500",
  "https://picsum.photos/id/1035/800/500",
];

function App() {
  const [current, setCurrent] = useState(0);

  const previousSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "40px",
      }}
    >
      <h1>Image Slider</h1>

      <img
        src={images[current]}
        alt="slide"
        style={{
          width: "700px",
          maxWidth: "90%",
          borderRadius: "10px",
        }}
      />

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={previousSlide}
          style={{ marginRight: "15px", padding: "10px 20px" }}
        >
          Previous
        </button>

        <button
          onClick={nextSlide}
          style={{ padding: "10px 20px" }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;