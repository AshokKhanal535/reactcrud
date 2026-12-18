import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'
import type { Employee } from './types'
import { API_URL } from './config'

function App() {
  const [employees, setEmployees] = useState<Employee[]>([])   // [READ]
  const [name, setName] = useState('')                         // [CREATE][UPDATE] form fields
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)   // [UPDATE] NEW: null = add mode, number = editing that id

  const loadEmployees = () => {
    fetch(API_URL)                                             // [READ]
        .then((res) => res.json())
        .then((data) => setEmployees(data))
  }

  useEffect(() => {
    loadEmployees()                                            // [READ] once on page load
  }, [])

  // NEW: one place to clear the form and go back to add mode
  const resetForm = () => {                                    // [UPDATE]
    setName('')
    setEmail('')
    setDepartment('')
    setEditingId(null)
  }

  // CHANGED: now branches between add (POST) and save (PUT)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    if (editingId === null) {
      fetch(API_URL, {                                         // [CREATE] POST (same as before)
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, department }),
      }).then(() => {
        resetForm()                                            // CHANGED: was three setX('') calls
        loadEmployees()
      })
    } else {
      fetch(`${API_URL}/${editingId}`, {                       // [UPDATE] NEW: PUT /api/employees/{id}
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, department }),
      }).then(() => {
        resetForm()                                            // [UPDATE] back to add mode
        loadEmployees()                                        // [UPDATE][READ] refresh the table
      })
    }
  }

  // NEW: Edit button handler, copies the clicked row into the form
  const handleEdit = (emp: Employee) => {                      // [UPDATE]
    setEditingId(emp.id)                                       // [UPDATE] switch to edit mode
    setName(emp.name)                                          // [UPDATE] fill the controlled inputs
    setEmail(emp.email)
    setDepartment(emp.department)
  }

  const handleDelete = (id: number) => {                       // [DELETE]
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        .then(() => {                                            // CHANGED: was .then(() => loadEmployees())
          if (editingId === id) resetForm()                      // NEW: deleting the row being edited leaves edit mode
          loadEmployees()
        })
  }

  return (
      <div className="container">
        <h1>Employees</h1>

        <div className="card">
          <h2>{editingId === null ? 'Add employee' : 'Edit employee'}</h2>   {/* CHANGED: heading follows the mode */}
          <form className="form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                  id="name"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                  id="email"
                  placeholder="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
              />
            </div>
            <div className="field">
              <label htmlFor="department">Department</label>
              <input
                  id="department"
                  placeholder="Department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  required
              />
            </div>
            <button type="submit" className="btn">
              {editingId === null ? 'Add' : 'Save'}              {/* CHANGED: label follows the mode */}
            </button>
            {editingId !== null && (                             // NEW: Cancel appears only in edit mode
                <button
                    type="button"                                    // NEW: "button", so it does NOT submit the form
                    className="btn btn-secondary"                    // [CSS] NEW: grey variant
                    onClick={resetForm}
                >
                  Cancel
                </button>
            )}
          </form>
        </div>

        <div className="card">
          <h2>All employees</h2>
          <table className="table">
            <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {employees.map((e) => (
                <tr
                    key={e.id}
                    className={e.id === editingId ? 'row-editing' : undefined}   // [CSS] NEW: highlights the row being edited
                >
                  <td>{e.id}</td>
                  <td>{e.name}</td>
                  <td>{e.email}</td>
                  <td>{e.department}</td>
                  <td>
                    <button
                        className="btn btn-edit"                   // [CSS] NEW: green variant
                        onClick={() => handleEdit(e)}              // [UPDATE] NEW: passes the whole row
                    >
                      Edit
                    </button>
                    <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(e.id)}         // [DELETE]
                    >
                      Delete
                    </button>
                  </td>
                </tr>
            ))}
            </tbody>
          </table>
        </div>
      </div>
  )
}

export default App