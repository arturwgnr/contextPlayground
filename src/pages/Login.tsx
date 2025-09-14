import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const nav = useNavigate();

  function handleMainPage() {
  nav('/')
}

function handleLogin(e) {

  e.preventDefault();

  const user = {
    email,
    password,
  }

  console.log(user);

  setEmail('');
  setPassword('');
}

  return (
    <section className="login">
      <div className="login-box">
        <h1 className="login-title">Login</h1>
        <form className="login-form">
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="login-input" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="login-input" />
          <button onClick={handleLogin} type="submit" className="btn login-button">Login</button>
        </form>
        <p className="login-hint">Don’t have an account? <a onClick={handleMainPage} href="#">Sign up</a></p>
      </div>
    </section>
  );
}
