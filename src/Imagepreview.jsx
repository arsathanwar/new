import { useState } from "react";

function ImagePreview() {
  const [imageUrl, setImageUrl] = useState("");

  const handleUpload = async (e) => {
    const formData = new FormData();
    formData.append("image", e.target.files[0]);

    const res = await fetch("http://localhost:5000/api/images/upload", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    setImageUrl(`http://localhost:5000/${data.image.path}`);
  };

  return (
    <div>
      <h2>Upload & Preview Image</h2>

      <input type="file" onChange={handleUpload} />

      {imageUrl && (
        <img
          src={imageUrl}
          alt="Uploaded"
          width="200"
        />
      )}
    </div>
  );
}

export default ImagePreview;
