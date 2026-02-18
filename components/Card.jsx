import React from 'react'

const Card = (props) => {
  return (
    <div className='card'>
      <div className="name">
        <h1>{props.name}</h1>
      <h2>name</h2>
      </div>

      <div className="email">
          <h1>{props.email}</h1>
      <h2>email</h2>

      </div>
      
      
    </div>
  )
}

export default Card
