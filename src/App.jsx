import React, { useState } from 'react'
import Card from '../components/Card.jsx'

const App = () => {
  const [name, setname] = useState('')
  const [email, setemail] = useState('')
  const [user, setuser] = useState([])
  function formsubmit(e){
    e.preventDefault();
    const newuser=[...user]
    console.log(newuser)
    newuser.push({name,email})
    setuser(newuser)
    setname('')
    setemail('')

  }
  return (
    <div>
      <form
      onSubmit={(e)=>{
        formsubmit(e)
      }}>

        <input
        value={name}
        required
        onChange={(e)=>{
          setname(e.target.value)
        }}
        placeholder='name'
        type="text"
         />

         <input
        value={email}
        required
        onChange={(e)=>{
          setemail(e.target.value)
        }}
        placeholder='email'
        type="email"
         />
         <button>Submit</button>




      </form>

      {user.map((item,index)=>{
        return <Card key={index} name={item.name} email={item.email}/>
      })}

      
    </div>
  )
}

export default App
