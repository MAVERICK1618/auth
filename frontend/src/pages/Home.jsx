import { useEffect, useState } from "react";
import api from "../api";
import "../styles/Home.css";
import Note from "../components/Notes";

function Home() {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    getNotes();
  }, []);

  const getNotes = () => {
    api
      .get("/api/notes/")
      .then((res) => res.data)
      .then((data) => {
        setNotes(data);
        console.log(data);
      })
      .catch((err) => alert(err));
  };

  const deleteNotes = (id) => {
    api
      .delete(`/api/notes/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) alert("Note deleted!");
        else alert("Failed to delete");
        getNotes();
      })
      .catch((error) => alert(error));
  };

  const createNotes = (e) => {
    e.preventDefault();
    api
      .post("/api/notes/", { title, content })
      .then((res) => {
        if (res.status == 201) alert("Note created!");
        else alert("Failed to create");
        getNotes();
      })
      .catch((err) => alert(err));
  };

  return (
    <div>
      <div>
        {notes.map((note) => (
          <Note key={note.id} note={note} onDelete={deleteNotes} />
        ))}
      </div>
      <h2
        style={{
          display: "flex",
          justifyContent: "center",
          alignContent: "center",
        }}
      >
        Create a Note
      </h2>
      <form onSubmit={createNotes}>
        <label htmlFor="title">Title : </label>
        <br />
        <input
          type="text"
          id="title"
          name="title"
          required
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          value={title}
        />
        <label htmlFor="content">Content : </label>
        <br />
        <textarea
          name="content"
          id="content"
          required
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
          }}
        ></textarea>
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}

export default Home;
