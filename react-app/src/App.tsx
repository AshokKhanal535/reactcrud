import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'                    // NEW for post employee
import './App.css'

type Employee = {
  id: number
  name: string
  email: string
  department: string
}

const API_URL = 'http://localhost:8081/api/employees'

function App() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [name, setName] = useState('')                    // NEW  for post employee
  const [email, setEmail] = useState('')                  // NEW  for post employee
  const [department, setDepartment] = useState('')        // NEW  for post employee

  // CHANGED: the fetch used to sit inside useEffect.
  // Now it's a named function so it can be reused after adding.
  const loadEmployees = () => {
    fetch(API_URL)
        .then((res) => res.json())
        .then((data) => setEmployees(data))
  }

  useEffect(() => {
    loadEmployees()                                       // CHANGED: calls the function instead of inline fetch
  }, [])

  // NEW: whole handler
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, department }),
    }).then(() => {
      setName('')
      setEmail('')
      setDepartment('')
      loadEmployees()
    })
  }

  return (
      <div className="container">                              {/* CHANGED: was a bare <div> */}
        <h1>Employees</h1>

        <div className="card">                                 {/* NEW: box around the form */}
          <h2>Add employee</h2>                                {/* NEW */}
          <form className="form" onSubmit={handleSubmit}>      {/* CHANGED: added className */}
            <div className="field">                            {/* NEW: wrapper div per input */}
              <label htmlFor="name">Name</label>               {/* NEW */}
              <input
                  id="name"                                      // NEW
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
              />
            </div>
            <div className="field">                            {/* NEW */}
              <label htmlFor="email">Email</label>             {/* NEW */}
              <input
                  id="email"                                     // NEW
                  placeholder="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
              />
            </div>
            <div className="field">                            {/* NEW */}
              <label htmlFor="department">Department</label>  {/* NEW */}
              <input
                  id="department"                                // NEW
                  placeholder="Department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  required
              />
            </div>
            <button type="submit" className="btn">Add</button> {/* CHANGED: added className */}
          </form>
        </div>

        <div className="card">                                 {/* NEW: box around the table */}
          <h2>All employees</h2>                               {/* NEW */}
          <table className="table">                            {/* CHANGED: className replaces border={1} cellPadding={6} */}
            <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
            </tr>
            </thead>
            <tbody>
            {employees.map((e) => (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td>{e.name}</td>
                  <td>{e.email}</td>
                  <td>{e.department}</td>
                </tr>
            ))}
            </tbody>
          </table>
        </div>
      </div>
  )
}

export default App