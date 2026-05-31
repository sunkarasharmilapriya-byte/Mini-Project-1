import React, { useState, useEffect } from "react";

/* ---------------- LOCAL STORAGE KEYS ---------------- */
const STUDENTS_KEY = "students";
const SESSION_KEY = "student_session";

/* ---------------- LOCAL STORAGE FUNCTIONS ---------------- */
function getStudents() {
  return JSON.parse(localStorage.getItem(STUDENTS_KEY)) || [];
}

function saveStudents(students) {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}

function saveSession(student) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(student));
}

function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

/* ================= SIGNUP PAGE ================= */
function Signup({ setPage }) {
  const [form, setForm] = useState({
    name: "",
    roll: "",
    year: "",
    course: "",
    college: "",
    email: "",
    password: "",
  });

  /* INPUT EVENTS */
  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  /* FORM SUBMIT */
  function handleSubmit(event) {
    event.preventDefault();

    const students = getStudents();

    const studentExists = students.find(
      (student) => student.email === form.email
    );

    if (studentExists) {
      alert("Student already registered");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: form.name,
      roll: form.roll,
      year: form.year,
      course: form.course,
      college: form.college,
      email: form.email,
      password: form.password,
    };

    saveStudents([...students, newStudent]);

    alert("Signup Successful");

    setForm({
      name: "",
      roll: "",
      year: "",
      course: "",
      college: "",
      email: "",
      password: "",
    });

    setPage("login");
  }

  return (
    <div className="container">
      <div className="box">
        <h1>Student Signup</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="roll"
            placeholder="Enter Roll Number"
            value={form.roll}
            onChange={handleChange}
            required
          />


          {/* YEAR FIELD */}
          <input
            type="text"
            name="year"
            placeholder="Enter Year"
            value={form.year}
            onChange={handleChange}
            required
          />


          <input
            type="text"
            name="course"
            placeholder="Enter Course"
            value={form.course}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="college"
            placeholder="Enter College"
            value={form.college}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            <em>Signup</em>
          </button>
        </form>

        <p>
          Already have account?{" "}
          <span onClick={() => setPage("login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

/* ================= LOGIN PAGE ================= */
function Login({ setPage, setStudent }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const students = getStudents();

    const foundStudent = students.find(
      (student) =>
        student.email === form.email &&
        student.password === form.password
    );

    if (!foundStudent) {
      alert("Invalid Email or Password");
      return;
    }

    saveSession(foundStudent);

    setStudent(foundStudent);

    alert("Login Successful");

    setForm({
      email: "",
      password: "",
    });

    setPage("dashboard");
  }

  return (
    <div className="container">
      <div className="box">
        <h1>Student Login</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            <em>Login</em>
          </button>
        </form>

        <p>
          Don't have account?{" "}
          <span onClick={() => setPage("signup")}>
            Signup
          </span>
        </p>
      </div>
    </div>
  );
}

/* ================= DASHBOARD ================= */
function Dashboard({ student, logout }) {
  return (
    <div className="container">
      <div className="box">
        <h1>Student Dashboard</h1>

        <h2>Welcome {student.name}</h2>

        <p>
          <strong>Roll No:</strong> {student.roll}
        </p>

        <p>
          <strong>Year:</strong> {student.year}
        </p>

        <p>
          <strong>Course:</strong> {student.course}
        </p>

        <p>
          <strong>College:</strong> {student.college}
        </p>

        <p>
          <strong>Email:</strong> {student.email}
        </p>

        <button onClick={logout}>
          <em>Logout</em>
        </button>
      </div>
    </div>
  );
}

/* ================= MAIN APP ================= */
export default function App() {
  const [page, setPage] = useState("signup");
  const [student, setStudent] = useState(null);

  /* AUTO LOGIN */
  useEffect(() => {
    const session = getSession();

    if (session) {
      setStudent(session);
      setPage("dashboard");
    }
  }, []);

  /* LOGOUT */
  function logout() {
    clearSession();
    setStudent(null);
    setPage("login");
  }

  /* CSS */
  useEffect(() => {
    const style = document.createElement("style");

    style.innerHTML = `
      body {
        margin: 0;
        font-family: Arial, sans-serif;
        background: linear-gradient(135deg, #4d34ef, #130101);
      }

      .container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
      }

      .box {
        width: 380px;
        background: rgba(123, 193, 212, 0.9);
        padding: 30px;
        border-radius: 15px;
        box-shadow: 0 8px 20px rgba(1, 24, 23, 0.94);
        text-align: center;
      }

      .row {
        display: flex;
        gap: 10px;
      }

      .row input {
        width: 50%;
      }

      h1 {
        margin-bottom: 20px;
        color: #ec148a;
      }

      h2 {
        color: #a10deb;
      }

      input {
        width: 100%;
        padding: 12px;
        margin-top: 12px;
        border: 1px solid #f10b0b;
        border-radius: 8px;
        outline: none;
        font-size: 15px;
        box-sizing: border-box;
      }

      input:focus {
        border-color: #8cb3df;
        box-shadow: 0 0 5px rgba(7, 11, 15, 0.5);
      }

      button {
        width: 100%;
        padding: 12px;
        margin-top: 18px;
        border: none;
        background: linear-gradient(90deg, #030e1c, #00c6ff);
        color: white;
        border-radius: 8px;
        cursor: pointer;
        font-size: 16px;
        font-weight: bold;
        transition: 0.3s;
      }

      button:hover {
        transform: scale(1.03);
      }

      p {
        margin-top: 15px;
        color: #820a46;
      }

      span {
        color: black;
        cursor: pointer;
        font-weight: bold;
      }

      span:hover {
        text-decoration: underline;
      }
    `;

    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  /* PAGE ROUTING */
  if (page === "signup") {
    return <Signup setPage={setPage} />;
  }

  if (page === "login") {
    return (
      <Login
        setPage={setPage}
        setStudent={setStudent}
      />
    );
  }

  return (
    <Dashboard
      student={student}
      logout={logout}
    />
  );
}