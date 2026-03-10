import { useState, useEffect } from "react";

function StudentForm({
  open,
  setOpen,
  addStudent,
  updateStudent,
  editingStudent,
  setEditingStudent
}) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        email: editingStudent.email,
        age: editingStudent.age
      });
    }
  }, [editingStudent]);

  if (!open) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, age } = formData;

    if (!name || !email || !age) {
      setError("All fields are required");
      return;
    }

    const emailRegex = /^\S+@\S+\.\S+$/;

    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      return;
    }

    if (editingStudent) {
      updateStudent({
        ...editingStudent,
        name,
        email,
        age: Number(age)
      });

      setEditingStudent(null);

    } else {
      addStudent({
        name,
        email,
        age: Number(age)
      });
    }

    setFormData({
      name: "",
      email: "",
      age: ""
    });

    setError("");
    setOpen(false);
  };

  const handleClose = () => {
    setFormData({
      name: "",
      email: "",
      age: ""
    });

    setError("");
    setEditingStudent(null);
    setOpen(false);
  };

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 bg-black/40 flex items-center justify-center"
    >

      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-lg w-full max-w-md p-6"
      >

        <h2 className="text-xl font-semibold mb-4">
          {editingStudent ? "Edit Student" : "Add Student"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            placeholder="Name"
            className="w-full border border-slate-300 rounded-md px-3 py-2"
          />

          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            placeholder="Email"
            className="w-full border border-slate-300 rounded-md px-3 py-2"
          />

          <input
            name="age"
            value={formData.age}
            onChange={handleChange}
            type="number"
            placeholder="Age"
            className="w-full border border-slate-300 rounded-md px-3 py-2"
          />

          <div className="flex justify-end gap-2">

            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 border rounded-md"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md"
            >
              {editingStudent ? "Update" : "Save"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default StudentForm;