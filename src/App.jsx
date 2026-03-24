import { useState } from "react";

function App() {
  const [meme, setMeme] = useState("");
  const [search, setSearch] = useState("");

  const API_KEY = "LRSiRTGroQ5CJ33H9B1P6tYwahmy2W79";

  const generateMeme = async () => {
    const res = await fetch(
      `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=meme`,
    );

    const data = await res.json();
    setMeme(data.data.images.original.url);
  };

  const searchMeme = async () => {
    const res = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${search}&limit=1`,
    );

    const data = await res.json();
    setMeme(data.data[0].images.original.url);
  };

  const downloadMeme = () => {
    const link = document.createElement("a");
    link.href = meme;
    link.download = "meme.gif";
    link.click();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Meme Generator</h1>

      <input
        type="text"
        placeholder="Search meme..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      <div>
        <button style={styles.button} onClick={searchMeme}>
          Search Meme
        </button>

        <button style={styles.button} onClick={generateMeme}>
          Random Meme
        </button>
      </div>

      {meme && (
        <>
          <img src={meme} alt="meme" style={styles.image} />

          <button style={styles.download} onClick={downloadMeme}>
            Download Meme
          </button>
        </>
      )}
    </div>
  );
}
const styles = {
  container: {
    height: "100vh",
    width: "100%",
    backgroundColor: "#b692d8",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "#520d63",
    fontSize: "40px",
    marginBottom: "20px",
  },

  input: {
    padding: "10px",
    margin: "10px",
    width: "250px",
    borderRadius: "5px",
    border: "1px solid gray",
  },

  button: {
    padding: "10px 20px",
    margin: "10px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "none",
  },

  image: {
    width: "400px",
    marginTop: "20px",
    borderRadius: "10px",
  },

  download: {
    padding: "10px 20px",
    marginTop: "15px",
    cursor: "pointer",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#520d63",
    color: "white",
  },
};

export default App;
