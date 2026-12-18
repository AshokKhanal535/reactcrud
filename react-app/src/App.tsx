import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'                    // NEW for post employee

type Employee = {
  id: number
  name: string
  email: string
  department: string
}

const API_URL = 'http://localhost:8080/api/employees'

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
      <div>
        <h1>Employees</h1>

        {/* NEW: entire form block starts */}
        <form onSubmit={handleSubmit}>
          <input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
          />
          <input
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
          />
          <input
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
          />
          <button type="submit">Add</button>
        </form>
        {/* NEW: form block ends */}

        <table border={1} cellPadding={6}>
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
  )
}

export default App