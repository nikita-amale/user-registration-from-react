// import React from 'react'

// function User() {
// const[user,setUser]=useState({
//     username:'',
//     password:'',
//     firstname:'',
//     lastname:'',
// })
// const inputHandler=(e)=>{
//     const{name,value}=e.target;
//     setUser({...user,[name]:value});
// }
// const register=(e)=>{
//     e.preventDefault();
//     console.log(user);
    
// }

//   return (
//     <div>
//         <form onSubmit={register}>
//             <label>username</label> &nbsp;
//             <input type="text"
//             name="username" value={user.username}onChange={inputHandler}
//             /> <br/><br/>
//             <label>password</label> &nbsp;
//             <input type="text"
//             name="password" value={user.password}onChange={inputHandler}
//             /> <br/><br/>
//            <label>firstname</label> &nbsp;
//             <input type="text"
//             name="firstname" value={user.firstname}onChange={inputHandler}
//             /> <br/><br/>
//             <label>lastname</label> &nbsp;
//             <input type="text"
//             name="lastname" value={user.lastname}onChange={inputHandler}
//             </form>    </div>
    
//   )
// }

// export default User




// import React, { useState } from 'react';

// function User() {
//   const [user, setUser] = useState({
//     username: '',
//     password: '',
//     firstname: '',
//     lastname: '',
//   });

//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     setUser({ ...user, [name]: value });
//   };

//   const register = (e) => {
//     e.preventDefault();
//     console.log(user); // Logs the full user object
//   };

//   return (
//     <div>
//       <form onSubmit={register}>
//         <label>Username</label> &nbsp;
//         <input
//           type="text"
//           name="username"
//           value={user.username}
//           onChange={inputHandler}
//         />
//         <br /><br />

//         <label>Password</label> &nbsp;
//         <input
//           type="password"
//           name="password"
//           value={user.password}
//           onChange={inputHandler}
//         />
//         <br /><br />

//         <label>First Name</label> &nbsp;
//         <input
//           type="text"
//           name="firstname"
//           value={user.firstname}
//           onChange={inputHandler}
//         />
//         <br /><br />

//         <label>Last Name</label> &nbsp;
//         <input
//           type="text"
//           name="lastname"
//           value={user.lastname}
//           onChange={inputHandler}
//         />
//         <br /><br />

//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// }

// export default User;


import React, { useState } from 'react';

function User() {
  const [user, setUser] = useState({
    username: '',
    password: '',
    firstname: '',
    lastname: '',
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const register = (e) => {
    e.preventDefault();
    console.log(user); // Logs user object in console
  };

  return (
    <div>
      <form onSubmit={register}>
        <label>Username</label> &nbsp;
        <input
          type="text"
          name="username"
          value={user.username}
          onChange={inputHandler}
        />
        <br /><br />

        <label>Password</label> &nbsp;
        <input
          type="password"
          name="password"
          value={user.password}
          onChange={inputHandler}
        />
        <br /><br />

        <label>First Name</label> &nbsp;
        <input
          type="text"
          name="firstname"
          value={user.firstname}
          onChange={inputHandler}
        />
        <br /><br />

        <label>Last Name</label> &nbsp;
        <input
          type="text"
          name="lastname"
          value={user.lastname}
          onChange={inputHandler}
        />
        <br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default User;
