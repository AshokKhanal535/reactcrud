## Progress so far

| Step | File | What | Status |
|---|---|---|---|
| Setup | PowerShell / IntelliJ | New machine: Node v26.15.1, npm 11.21.3, Vite React-TS project, `npm run dev` | Done |
| Backend | IntelliJ | Spring Boot + H2 running on 8080, `@CrossOrigin` for `http://localhost:5173` | Done |
| Seed data | `DataLoader.java` | `CommandLineRunner` loads 5 employees (optional record version `SeedEmployee`) | Done |
| **1** | `src/App.tsx` | **READ**: fetch and show all employees | **Done** (table shows data) |
| **2** | `src/App.tsx` | **CREATE**: add-employee form, POST | **Code given, not yet confirmed.** Test tomorrow: add a row and check that id 6 appears |
| **3** | `src/App.tsx` | **DELETE**: Delete button per row | Remaining |
| **4** | `src/App.tsx` | **UPDATE**: Edit button, reuse the form, PUT | Remaining |
| **5** | `src/types.ts` | Move the `Employee` type out | Remaining |
| **6** | `src/api.ts` | Move fetch calls into functions (like a service class) | Remaining |
| **7** | `src/EmployeeForm.tsx` | Form as its own component (props) | Remaining |
| **8** | `src/EmployeeList.tsx` | Table as its own component (props) | Remaining |
| **9** | `src/App.tsx` | Loading and error messages | Remaining |

## Tomorrow's startup checklist

| # | Where | Action |
|---|---|---|
| 1 | IntelliJ (backend) | Run the Spring Boot app, then check `http://localhost:8080/api/employees` |
| 2 | Terminal in `react-app` | `npm run dev` |
| 3 | Browser | Open `http://localhost:5173`, then add one employee to confirm Step 2 |
| 4 | Here | Reply **"next"** and I'll give you Step 3 (DELETE) |

## Going forward

Understood: from Step 3 on, I'll give you the **full file every time**, with `// NEW` and `// CHANGED` markers and unmarked lines meaning unchanged, plus a short diff table at the end.

Good night!