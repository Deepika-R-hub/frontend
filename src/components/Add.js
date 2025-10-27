import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [msg, setMsg] = useState(null);

  const [art, setArt] = useState({
    id: 0,
    title: "",
    price: 0,
  });

  const handlePost = async () => {
    try {
      const resp = await axios.post("https://backend-p9vb.onrender.com/artworks", art);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg(e.message);
      console.log(e);
    }
  };

  return (
    <>
      <h1>Add New Artwork</h1>

      <input
        type="text"
        value={art.id}
        onChange={(e) => setArt({ ...art, id: e.target.value })}
        placeholder="Artwork ID"
      />
      <input
        type="text"
        value={art.title}
        onChange={(e) => setArt({ ...art, title: e.target.value })}
        placeholder="Artwork Title"
      />
      <input
        type="text"
        value={art.price}
        onChange={(e) => setArt({ ...art, price: e.target.value })}
        placeholder="Artwork Price"
      />

      <button onClick={handlePost}>Add Artwork</button>

      {msg && <p>{msg}</p>}
    </>
  );
}

export default Add;
