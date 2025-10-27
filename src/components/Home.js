import React, { useState, useEffect } from "react";
import axios from "axios";

function Home() {
  const [data, setData] = useState(null);
  const [msg, setMsg] = useState(null);

  const handleGet = async () => {
    try {
      const resp = await axios.get("https://backend-p9vb.onrender.com/artworks");
      console.log(resp.data);
      setData(resp.data);
      setMsg(resp.data.msg);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    handleGet();
  }, []);

  return (
    <>
      <h1>Artwork Gallery</h1>
      {data ? (
        data.map((d) => (
          <h2 key={d.id}>
            Artwork ID: {d.id} — <b>{d.title}</b> priced at ₹{d.price}
          </h2>
        ))
      ) : (
        <h2>No artworks available</h2>
      )}

      {msg && <p>{msg}</p>}
    </>
  );
}

export default Home;
