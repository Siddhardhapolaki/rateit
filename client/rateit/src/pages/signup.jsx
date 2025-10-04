import { useState } from "react";
import axios from "axios";
import "./styles/form.css";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", address: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:5000/auth/signup", formData);
    alert(res.data.message || "Signup successful");
  } catch (err) {
    console.log(err.response?.data); // <-- Log the actual error
    alert(err.response?.data?.message || "Signup failed");
  }
};



  return (
    <div className="form-container">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="text" name="address" placeholder="Address" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Signup;
