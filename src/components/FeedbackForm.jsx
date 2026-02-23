import { useState } from "react";

export const FeedbackForm = () => {
  const[formVisible,setFormVisible]=useState(false)
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    country: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.email.includes("@")) {
      newErrors.email = "Please enter a valid e-mail";
    }

    if (form.phone.length < 10) {
      newErrors.phone = "Please enter a valid number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log(form);
      alert("Feedback Submitted!");
    }
  };

  return (
    <div className="form">
    <button className="form-btn" onClick={()=>setFormVisible((prev)=>!prev)}>We’re Listening!</button>
    {
      (formVisible)&&(
    <form className="feedback-form" onSubmit={handleSubmit}>
      <h2>Thank you so much for taking the time!</h2>
      <p>Please provide the below details!</p>

      <label>First Name:</label>
      <input
        type="text"
        name="firstName"
        placeholder="John"
        value={form.firstName}
        onChange={handleChange}
      />

      <label>Last Name:</label>
      <input
        type="text"
        name="lastName"
        placeholder="Doe"
        value={form.lastName}
        onChange={handleChange}
      />

      <label>Address:</label>
      <textarea
        name="address"
        placeholder="Enter your full Postal Address"
        value={form.address}
        onChange={handleChange}
      />

      <label>Country:</label>
      <input
        type="text"
        name="country"
        placeholder="India"
        value={form.country}
        onChange={handleChange}
      />

      <label>Email ID:</label>
      <input
        type="email"
        name="email"
        placeholder="example@sample.com"
        value={form.email}
        onChange={handleChange}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <label>Phone Number:</label>
      <div className="phone-group">
        <span>+91</span>
        <input
          type="text"
          name="phone"
          placeholder="123456789"
          value={form.phone}
          onChange={handleChange}
        />
      </div>
      {errors.phone && <p className="error">{errors.phone}</p>}

      <button type="submit" className="submit-btn">
        Submit Feedback
      </button>
    </form>
)}
    </div> 
  );
};