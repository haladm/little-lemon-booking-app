import React, { useEffect, useState } from "react";

function App() {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > lastScrollY) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }
      setLastScrollY(window.scrollY);
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Required";
    if (!form.email.includes("@")) newErrors.email = "Invalid email";
    if (!form.message.trim()) newErrors.message = "Required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validate()) {
      alert("Message sent!");
      setForm({ name: "", email: "", message: "" });
      setErrors({});
    }
  }

  return (
    <div style={{ fontFamily: "Arial" }}>
      <header
        style={{
          position: "fixed",
          top: showHeader ? "0" : "-80px",
          width: "100%",
          background: "#222",
          color: "white",
          padding: "20px",
          display: "flex",
          justifyContent: "space-between",
          transition: "0.3s",
        }}
      >
        <div>
          <a href="https://github.com" target="_blank" style={{ color: "white", margin: "10px" }}>GitHub</a>
          <a href="https://linkedin.com" target="_blank" style={{ color: "white", margin: "10px" }}>LinkedIn</a>
        </div>

        <div>
          <a href="#home" style={{ color: "white", margin: "10px" }}>Home</a>
          <a href="#projects" style={{ color: "white", margin: "10px" }}>Projects</a>
          <a href="#contact" style={{ color: "white", margin: "10px" }}>Contact</a>
        </div>
      </header>

      <section id="home" style={{ height: "100vh", textAlign: "center", paddingTop: "100px" }}>
        <img src="https://i.pravatar.cc/150" alt="" style={{ borderRadius: "50%" }} />
        <h1>My Portfolio</h1>
        <p>Frontend Developer</p>
      </section>

      <section id="projects" style={{ padding: "50px" }}>
        <h2>Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <div style={{ border: "1px solid #ccc", padding: "20px" }}>Project 1</div>
          <div style={{ border: "1px solid #ccc", padding: "20px" }}>Project 2</div>
          <div style={{ border: "1px solid #ccc", padding: "20px" }}>Project 3</div>
          <div style={{ border: "1px solid #ccc", padding: "20px" }}>Project 4</div>
        </div>
      </section>

      <section id="contact" style={{ padding: "50px" }}>
        <h2>Contact Me</h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" onChange={handleChange} /><br />
          {errors.name && <span>{errors.name}</span>}<br />

          <input name="email" placeholder="Email" onChange={handleChange} /><br />
          {errors.email && <span>{errors.email}</span>}<br />

          <textarea name="message" placeholder="Message" onChange={handleChange}></textarea><br />
          {errors.message && <span>{errors.message}</span>}<br />

          <button type="submit">Send</button>
        </form>
      </section>
    </div>
  );
}

export default App;