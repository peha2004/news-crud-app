
import { useState } from "react";
import "./App.css";

function App() {

  const [newsList, setNewsList] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author: ""
  });

  const [editId, setEditId] = useState(null);

  return (
    <div className="container">

      <h1>News Management System</h1>

      <form>

        <h2>{editId ? "Edit News" : "Create News"}</h2>

        <input
          type="text"
          placeholder="News Title"
          value={formData.title}
          onChange={(e) =>
            setFormData({
              ...formData,
              title: e.target.value
            })
          }
          required
        />

        <textarea
          placeholder="News Content"
          value={formData.content}
          onChange={(e) =>
            setFormData({
              ...formData,
              content: e.target.value
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Author (Optional)"
          value={formData.author}
          onChange={(e) =>
            setFormData({
              ...formData,
              author: e.target.value
            })
          }
        />

        <button type="submit">
          {editId ? "Update News" : "Create News"}
        </button>

      </form>

      <h2>All News Posts</h2>

      {newsList.map((news) => (
        <div key={news.id} className="news-card">
          <h3>{news.title}</h3>
          <p>{news.content}</p>
          <small>Author: {news.author}</small>
        </div>
      ))}

    </div>
  );
}

export default App;
