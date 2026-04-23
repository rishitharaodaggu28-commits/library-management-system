import { useState } from 'react'
import './App.css'

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "Python Crash Course", author: "Eric Matthes", category: "Programming", quantity: 5 },
    { id: 2, title: "Machine Learning", author: "Tom M. Mitchell", category: "AI", quantity: 3 },
    { id: 3, title: "Clean Code", author: "Robert Martin", category: "Programming", quantity: 2 }
  ])
  const [members, setMembers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", phone: "1234567890" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "0987654321" }
  ])
  const [issues, setIssues] = useState([
    { id: 1, bookId: 1, memberId: 1, issueDate: "2026-04-01", returnDate: "2026-04-15", returned: false }
  ])
  const [activeTab, setActiveTab] = useState("books")
  const [newBook, setNewBook] = useState({ title: "", author: "", category: "", quantity: "" })
  const [newMember, setNewMember] = useState({ name: "", email: "", phone: "" })

  const addBook = () => {
    if (newBook.title && newBook.author) {
      setBooks([...books, { id: Date.now(), ...newBook, quantity: parseInt(newBook.quantity) || 1 }])
      setNewBook({ title: "", author: "", category: "", quantity: "" })
    }
  }

  const addMember = () => {
    if (newMember.name && newMember.email) {
      setMembers([...members, { id: Date.now(), ...newMember }])
      setNewMember({ name: "", email: "", phone: "" })
    }
  }

  const issueBook = (bookId, memberId) => {
    setIssues([...issues, { id: Date.now(), bookId, memberId, issueDate: new Date().toISOString().split('T')[0], returnDate: "", returned: false }])
    setBooks(books.map(b => b.id === bookId ? { ...b, quantity: b.quantity - 1 } : b))
  }

  const returnBook = (issueId, bookId) => {
    setIssues(issues.map(i => i.id === issueId ? { ...i, returned: true } : i))
    setBooks(books.map(b => b.id === bookId ? { ...b, quantity: b.quantity + 1 } : b))
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h1>📚 Library Management System</h1>
        <div className="nav-links">
          <button className={activeTab === "books" ? "active" : ""} onClick={() => setActiveTab("books")}>Books</button>
          <button className={activeTab === "members" ? "active" : ""} onClick={() => setActiveTab("members")}>Members</button>
          <button className={activeTab === "issues" ? "active" : ""} onClick={() => setActiveTab("issues")}>Issues</button>
        </div>
      </nav>

      <main className="main-content">
        {activeTab === "books" && (
          <section>
            <h2>Book Management</h2>
            <div className="form">
              <input placeholder="Title" value={newBook.title} onChange={e => setNewBook({...newBook, title: e.target.value})} />
              <input placeholder="Author" value={newBook.author} onChange={e => setNewBook({...newBook, author: e.target.value})} />
              <input placeholder="Category" value={newBook.category} onChange={e => setNewBook({...newBook, category: e.target.value})} />
              <input placeholder="Quantity" type="number" value={newBook.quantity} onChange={e => setNewBook({...newBook, quantity: e.target.value})} />
              <button onClick={addBook}>Add Book</button>
            </div>
            <table>
              <thead><tr><th>ID</th><th>Title</th><th>Author</th><th>Category</th><th>Quantity</th></tr></thead>
              <tbody>
                {books.map(b => <tr key={b.id}><td>{b.id}</td><td>{b.title}</td><td>{b.author}</td><td>{b.category}</td><td>{b.quantity}</td></tr>)}
              </tbody>
            </table>
          </section>
        )}

        {activeTab === "members" && (
          <section>
            <h2>Member Management</h2>
            <div className="form">
              <input placeholder="Name" value={newMember.name} onChange={e => setNewMember({...newMember, name: e.target.value})} />
              <input placeholder="Email" value={newMember.email} onChange={e => setNewMember({...newMember, email: e.target.value})} />
              <input placeholder="Phone" value={newMember.phone} onChange={e => setNewMember({...newMember, phone: e.target.value})} />
              <button onClick={addMember}>Add Member</button>
            </div>
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th></tr></thead>
              <tbody>
                {members.map(m => <tr key={m.id}><td>{m.id}</td><td>{m.name}</td><td>{m.email}</td><td>{m.phone}</td></tr>)}
              </tbody>
            </table>
          </section>
        )}

        {activeTab === "issues" && (
          <section>
            <h2>Issue/Return Management</h2>
            <table>
              <thead><tr><th>Issue ID</th><th>Book</th><th>Member</th><th>Issue Date</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {issues.map(i => {
                  const book = books.find(b => b.id === i.bookId)
                  const member = members.find(m => m.id === i.memberId)
                  return (
                    <tr key={i.id}>
                      <td>{i.id}</td><td>{book?.title}</td><td>{member?.name}</td><td>{i.issueDate}</td>
                      <td>{i.returned ? "✅ Returned" : "📖 Issued"}</td>
                      <td>{!i.returned && <button onClick={() => returnBook(i.id, i.bookId)}>Return</button>}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </section>
        )}
      </main>
    </div>
  )
}

export default App