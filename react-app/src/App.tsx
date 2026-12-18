import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'                                           // [CSS] loads App.css so the classes below take effect
import type { Employee } from './types'                      // NEW: replaces the local type definition
import { API_URL } from './config'                           // NEW: replaces the local constant


function App() {
  const [employees, setEmployees] = useState<Employee[]>([])   // [READ] holds the list; setEmployees() triggers a re-render
  const [name, setName] = useState('')                         // [CREATE] one state per form field
  const [email, setEmail] = useState('')                       // [CREATE]
  const [department, setDepartment] = useState('')             // [CREATE]

  const loadEmployees = () => {
    fetch(API_URL)                                             // [READ] GET /api/employees
        .then((res) => res.json())                               // [READ] response body -> JS array
        .then((data) => setEmployees(data))                      // [READ] store it, so the table redraws
  }

  useEffect(() => {
    loadEmployees()                                            // [READ] runs once on page load (the [] below)
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()                                         // [CREATE] stop the browser's full-page reload

    fetch(API_URL, {                                           // [CREATE] POST /api/employees
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, department }),       // [CREATE] JSON body, no id (DB generates it)
    }).then(() => {
      setName('')                                              // [CREATE] clear the form
      setEmail('')
      setDepartment('')
      loadEmployees()                                          // [CREATE][READ] re-fetch so the new row shows
    })
  }

  return (
      <div className="container">                                {/* [CSS] centered column */}
        <h1>Employees</h1>

        <div className="card">                                   {/* [CSS] white box around the form */}
          <h2>Add employee</h2>
          <form className="form" onSubmit={handleSubmit}>        {/* [CREATE] submit runs handleSubmit; [CSS] flex row with gap */}
            <div className="field">                              {/* [CSS] label + input stacked */}
              <label htmlFor="name">Name</label>
              <input
                  id="name"
                  placeholder="Name"
                  value={name}                                     // [CREATE] React owns the value...
                  onChange={(e) => setName(e.target.value)}        // [CREATE] ...and updates it on every keystroke
                  required
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                  id="email"
                  placeholder="Email"
                  type="email"
                  value={email}                                    // [CREATE]
                  onChange={(e) => setEmail(e.target.value)}       // [CREATE]
                  required
              />
            </div>
            <div className="field">
              <label htmlFor="department">Department</label>
              <input
                  id="department"
                  placeholder="Department"
                  value={department}                               // [CREATE]
                  onChange={(e) => setDepartment(e.target.value)}  // [CREATE]
                  required
              />
            </div>
            <button type="submit" className="btn">Add</button>   {/* [CREATE] triggers onSubmit; [CSS] blue button */}
          </form>
        </div>

        <div className="card">                                   {/* [CSS] white box around the table */}
          <h2>All employees</h2>
          <table className="table">                              {/* [CSS] table styling */}
            <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
            </tr>
            </thead>
            <tbody>
            {employees.map((e) => (                            // [READ] loop: one <tr> per employee (like ng-repeat)
                <tr key={e.id}>                                  {/* [READ] key helps React track rows */}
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