const Signup = () => {
  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2 style={{ textAlign: "center" }}>Sign Up</h2>
      <form>
        <div style={{ marginBottom: "15px" }}>
          <label>Username</label>
          <input 
            type="text" 
            placeholder="Enter username" 
            style={{ width: "100%", padding: "8px", marginTop: "5px" }} 
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <input 
            type="email" 
            placeholder="Enter email" 
            style={{ width: "100%", padding: "8px", marginTop: "5px" }} 
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Password</label>
          <input 
            type="password" 
            placeholder="Enter password" 
            style={{ width: "100%", padding: "8px", marginTop: "5px" }} 
          />
        </div>

        <button 
          type="submit" 
          style={{ width: "100%", padding: "10px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "5px" }}
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default Signup;

