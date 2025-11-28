import React, { useReducer } from "react";

// Initial student list
const initialState = [
  { id: 1, name: "Arjun", status: "" },
  { id: 2, name: "Priya", status: "" },
  { id: 3, name: "Rahul", status: "" }
];

// Reducer function
function attendanceReducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map(student =>
        student.id === action.id
          ? { ...student, status: "Present" }
          : student
      );

    case "MARK_ABSENT":
      return state.map(student =>
        student.id === action.id
          ? { ...student, status: "Absent" }
          : student
      );

    case "RESET":
      return state.map(student => ({ ...student, status: "" }));

    default:
      return state;
  }
}

function App() {
  const [students, dispatch] = useReducer(attendanceReducer, initialState);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Attendance Tracker</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.status || "Not Marked"}</td>
              <td>
                <button
                  onClick={() =>
                    dispatch({ type: "MARK_PRESENT", id: student.id })
                  }
                >
                  Present
                </button>

                <button
                  onClick={() =>
                    dispatch({ type: "MARK_ABSENT", id: student.id })
                  }
                  style={{ marginLeft: "10px" }}
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset Attendance
      </button>
    </div>
  );
}

export default App;
