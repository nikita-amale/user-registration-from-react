// import { useState } from 'react'
// import './App.css'

// function App() {
//   let[firstName,setFirstName]=useState(" ");
//   const inputHandler=(e)=>{
//     console.log(e);
//     let name=e.target.value;
//     setFirstName(name);
    
//   };
//   return(
//     <>
//     <input type="text"
//     name="firstName"
//     value={firstName}
//     onChange={inputHandler}
//     />
//     <br /><br/>
//     Your First Name:{firstName}
//         </>
//   );
// }



// import { useState } from 'react';
// import './App.css';
// import User from './User';

// function App() {
//   let [firstName, setFirstName] = useState(""); 
//   let [LastName,setLastName]=useState("");


//   const inputHandler = (e) => {
  
//     const{name,value}=e.target;
//     if(name=="firstName"){
//       setFirstName(value);
//     }else if(name=="lastName"){
//       setLastName(value);
//     }
//     // setFirstName(name);
//     // setLastName(name)
//     // console.log(name); 
//   };
//   return (
//     <>
//       <input
//         type="text"
//         name="firstName"
//         value={firstName}
//         onChange={inputHandler}
//       />
//       <br /><br />
//       Your First Name: {firstName}

//       <br/><br/>
//        <input
//         type="text"
//         name="LastName"
//         value={LastName}
//         onChange={inputHandler}
//       />
//       <br /><br />
//       Your Last Name: {LastName}
//     </>
//   );
// }

// export default App;


// import { useState } from 'react';
// import './App.css';
// import User from './User';   // ✅ Import User component

// function App() {
//   let [firstName, setFirstName] = useState(""); 
//   let [lastName, setLastName] = useState("");

//   const inputHandler = (e) => {
//     const { name, value } = e.target;
//     if (name === "firstName") {
//       setFirstName(value);
//     } else if (name === "lastName") {
//       setLastName(value);
//     }
//   };

//   return (
//     <>
//       <h2>Simple Input Example</h2>
//       <input
//         type="text"
//         name="firstName"
//         value={firstName}
//         onChange={inputHandler}
//         placeholder="Enter First Name"
//       />
//       <br /><br />
//       Your First Name: {firstName}

//       <br /><br />
//       <input
//         type="text"
//         name="lastName"
//         value={lastName}
//         onChange={inputHandler}
//         placeholder="Enter Last Name"
//       />
//       <br /><br />
//       Your Last Name: {lastName}

//       <hr />

//       <h2>Registration Form</h2>
//       <User />   {/* ✅ Using the User component */}
//     </>
//   );
// }

// export default App;


// import React, { useState } from "react";

// function GoogleForm() {
//   // State for form fields
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: ""
//   });

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value
//     });
//   };

//   // Handle form submit
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(`Form submitted!\n\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
    
//     // reset form
//     setFormData({ name: "", email: "", message: "" });
//   };

//   return (
//     <div style={{ margin: "30px auto", width: "400px" }}>
//       <h2>Simple Google Form in React</h2>
//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: "10px" }}>
//           <label>Name:</label><br />
//           <input
//             type="text"
//             name="name"
//             placeholder="Enter your name"
//             value={formData.name}
//             onChange={handleChange}
//             style={{ width: "100%", padding: "8px" }}
//             required
//           />
//         </div>

//         <div style={{ marginBottom: "10px" }}>
//           <label>Email:</label><br />
//           <input
//             type="email"
//             name="email"
//             placeholder="Enter your email"
//             value={formData.email}
//             onChange={handleChange}
//             style={{ width: "100%", padding: "8px" }}
//             required
//           />
//         </div>

//         <div style={{ marginBottom: "10px" }}>
//           <label>Message:</label><br />
//           <textarea
//             name="message"
//             placeholder="Enter your message"
//             value={formData.message}
//             onChange={handleChange}
//             style={{ width: "100%", padding: "8px" }}
//             required
//           />
//         </div>

//         <button type="submit" style={{ padding: "10px 20px" }}>
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }

// export default GoogleForm;
import React, { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="app">
      <div className="login-box">
        <h2>Log in with</h2>
        <div className="social-login">
          <button className="google-btn">Google</button>
          <button className="apple-btn">Apple</button>
        </div>

        <div className="divider">
          <span>or</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <p className="forgot">Forgot Password?</p>

          <button type="submit" className="login-btn">Log In</button>
        </form>

        <p className="signup">
          Don’t have an account? <a href="#">Signup</a>
        </p>
      </div>
    </div>
  );
}

export default App;
