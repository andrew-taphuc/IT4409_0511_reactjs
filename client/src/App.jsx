import { useState } from 'react'
import './App.css'
import AddUser from './components/AddUser'
import ResultTable from './components/ResultTable'
import SearchForm from './components/SearchForm'

function App() {
  const [kw, setKeyword] = useState("");
  const [newUser, setNewUser] = useState(null);
  return (
    <>
    
      <h1>Quản lý người dùng</h1>
      <SearchForm onChangeValue={setKeyword} />

      <AddUser onAdd={setNewUser} />
      <ResultTable keyword={kw} user={newUser} onAdded={() =>
        setNewUser(null)} />
    </>
  )
}

export default App
