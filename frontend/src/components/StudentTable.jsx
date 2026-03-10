function StudentTable({ students, deleteStudent, editStudent }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">

      <table className="w-full">

        <thead className="bg-slate-100 text-slate-700 text-sm">
          <tr>
            <th className="text-left px-6 py-3">Name</th>
            <th className="text-left px-6 py-3">Email</th>
            <th className="text-left px-6 py-3">Age</th>
            <th className="text-left px-6 py-3">Actions</th>
          </tr>
        </thead>

        <tbody className="text-slate-700 text-sm">

            {students.length === 0 ? (
            <tr>
                <td colSpan="4" className="text-center py-6 text-slate-500">
                No students found
                </td>
            </tr>
            ) : (
            students.map((student) => (
                <tr key={student.id} className="border-t">

                <td className="px-6 py-4">{student.name}</td>
                <td className="px-6 py-4">{student.email}</td>
                <td className="px-6 py-4">{student.age}</td>

                <td className="px-6 py-4 flex gap-2">

                    <button
                    onClick={() => editStudent(student)}
                    className="text-blue-600 hover:underline"
                    >
                    Edit
                    </button>

                    <button
                    onClick={() => deleteStudent(student.id)}
                    className="text-red-600 hover:underline"
                    >
                    Delete
                    </button>

                </td>

                </tr>
            ))
            )}

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;