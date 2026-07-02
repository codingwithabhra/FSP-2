import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import axios from "axios";

function App() {
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [images, setImages] = useState([]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get("https://fsp-1-six.vercel.app/images");
        if (response.data) {
          setImages(response.data);
        } else {
          setImages("No images yet.");
        }
      } catch (error) {
        console.error(error);
        setMessage("Failed to load images");
      }
    };
    fetchImages();
  }, []);

  const handleImageUpload = (event) => {
    setImage(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!image) {
      setMessage("Please select an image to upload");
      return;
    }

    console.log(image);

    const formData = new FormData();
    formData.append("image", image);
    console.log(formData);

    try {
      const response = await axios.post(
        "https://fsp-1-six.vercel.app/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      setUploadedImageUrl(response.data.imageUrl);
      setMessage("Image uploaded successfully");
    } catch (error) {
      console.error(error);
      setMessage("Image upload failed");
    }
  };

  return (
    <div className="text-center">
      <h1 className="py-3">Image Uploader</h1>
      <input type="file" onChange={handleImageUpload} />
      <br />
      <br />
      <button onClick={handleUpload} style={{ maxWidth: "80px" }}>
        Upload
      </button>
      <br />
      <br />
      <p>{message}</p>

      {uploadedImageUrl && (
        <div>
          <h3>Uploaded Image</h3>
          <img src={uploadedImageUrl} alt="Uploaded Image" />
        </div>
      )}

      <div>
        <h3>All uploaded images</h3>
        {images.length > 0 ? (
          images.map((img, index) => (
            <img src={img.imageUrl} alt={`Image${index}`} style={{maxWidth: "150px", maxHeight:"100px", margin: "15px", objectFit:"cover"}} />
          ))
        ) : (
          <p>No image found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
