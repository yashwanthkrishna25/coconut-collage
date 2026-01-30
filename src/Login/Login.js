import { useState } from "react";

import './Login.css';

function LoginForm({ onSubmit }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmittedData({
      username: username,
      password: password
    });

    if (onSubmit) {
      onSubmit();
    }
  };
return (
  <>
 
  <>
    
    <div id="login">
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        
         
        <button type="submit">Login</button>
       
      </form>

      {submittedData && (
        <div className="submitted-data">
          <h3>Entered Data</h3>
          <p>Username: {submittedData.username}</p>
          <p>Password: {submittedData.password}</p>
        </div>
      )}
    </div>
  </>
   </>
);
}

export default LoginForm;



