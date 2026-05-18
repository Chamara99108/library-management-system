import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    publishedYear: "",
  });

  // Fetch books
  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/api/books");

    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add new book
 const addBook = async () => {
  if (editingId) {
    await axios.put(
      `http://localhost:5000/api/books/${editingId}`,
      formData
    );

    setEditingId(null);
  } else {
    await axios.post(
      "http://localhost:5000/api/books",
      formData
    );
  }

  setFormData({
    title: "",
    author: "",
    category: "",
    publishedYear: "",
  });

  fetchBooks();
};

  // Delete book
  const deleteBook = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/books/${id}`
    );

    fetchBooks();
  };
  const editBook = (book) => {
  setEditingId(book._id);

  setFormData({
    title: book.title,
    author: book.author,
    category: book.category,
    publishedYear: book.publishedYear,
  });
};

  return (
    <div style={{ padding: "20px" }}>
      <h1>Library Management System</h1>

      <input
        type="text"
        name="title"
        placeholder="Book Title"
        value={formData.title}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="author"
        placeholder="Author"
        value={formData.author}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="publishedYear"
        placeholder="Published Year"
        value={formData.publishedYear}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={addBook}>
        {editingId ? "Update Book" : "Add Book"}
      </button>

      <hr />

      <h2>Books List</h2>

      {books.map((book) => (
        <div key={book._id}>
          <h3>{book.title}</h3>

          <p>Author: {book.author}</p>

          <p>Category: {book.category}</p>

          <p>Year: {book.publishedYear}</p>

          <button
            onClick={() => deleteBook(book._id)}
          >
            Delete
          </button>
          <button onClick={() => editBook(book)}>
            Edit
          </button>

          <hr />
        </div>
      ))}
    </div>
  );



}

export default App;