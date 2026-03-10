import { useState, useEffect } from "react";
import studentData from "./data/studentData";
import { exportToExcel } from "./utils/exportExcel";
import StudentTable from "./components/StudentTable";
import StudentForm from "./components/StudentForm";

import { Download, Plus } from "lucide-react";

function App() {

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : studentData;
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  // ADD STUDENT
  const addStudent = (student) => {

    setLoading(true);

    setTimeout(() => {

      const newStudent = {
        id: Date.now(),
        ...student
      };

      setStudents([...students, newStudent]);
      setLoading(false);

    }, 700);

  };

  // DELETE STUDENT
  const deleteStudent = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    setLoading(true);

    setTimeout(() => {

      const updatedStudents = students.filter(
        (student) => student.id !== id
      );

      setStudents(updatedStudents);
      setLoading(false);

    }, 700);

  };

  // UPDATE STUDENT
  const updateStudent = (updatedStudent) => {

    setLoading(true);

    setTimeout(() => {

      const updatedList = students.map((student) =>
        student.id === updatedStudent.id
          ? updatedStudent
          : student
      );

      setStudents(updatedList);
      setLoading(false);

    }, 700);

  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-6">

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">

          <h1 className="text-3xl font-semibold text-slate-800">
            Students Manager
          </h1>

          <div className="flex gap-3">

            <button
              onClick={() => exportToExcel(students)}
              className="flex gap-1 items-center bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all duration-100"
            >
              <Download className="size-4" />
              Download Excel
            </button>

            <button
              onClick={() => setShowForm(true)}
              className="flex gap-1 items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all duration-100"
            >
              <Plus className="size-4"/>
              Add Student
            </button>

          </div>

        </div>

        {/* Loading Indicator */}
        {loading && (
          <div className="flex items-center gap-2 mb-4 text-blue-600 text-sm">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            Processing request...
          </div>
        )}

        <StudentTable
          students={students}
          deleteStudent={deleteStudent}
          editStudent={handleEdit}
        />

        <StudentForm
          open={showForm}
          setOpen={setShowForm}
          addStudent={addStudent}
          updateStudent={updateStudent}
          editingStudent={editingStudent}
          setEditingStudent={setEditingStudent}
        />

      </div>

    </div>
  );
}

export default App;