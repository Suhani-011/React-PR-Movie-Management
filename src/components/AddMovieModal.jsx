import { useState } from "react";

const AddMovieModal = ({ onClose, onAdd }) => {
  const [form, setForm] = useState({
    title: "",
    genre: "",
    rating: "",
    image: "",
  });

  const handleSubmit = () => {
    onAdd(form);
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-box">
        <h2>Add Movie</h2>

        <input
          placeholder="Title"
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />
        <input
          placeholder="Genre"
          onChange={(e) =>
            setForm({ ...form, genre: e.target.value })
          }
        />
        <input
          placeholder="Rating"
          onChange={(e) =>
            setForm({ ...form, rating: e.target.value })
          }
        />
        <input
          placeholder="Image URL"
          onChange={(e) =>
            setForm({ ...form, image: e.target.value })
          }
        />

        <div className="modal-actions">
          <button onClick={handleSubmit}>Add</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default AddMovieModal;