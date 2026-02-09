import { useEffect, useState } from "react";

function ImageGallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/images")
      .then((res) => res.json())
      .then((data) => {
        setImages(data);
      });
  }, []);

  return (
    <div>
      <h2>Uploaded Images</h2>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {images.map((img) => (
          <img
            key={img._id}
            src={`http://localhost:5000/${img.path}`}
            alt="uploaded"
            width="150"
          />
        ))}
      </div>
    </div>
  );
}

export default ImageGallery;
