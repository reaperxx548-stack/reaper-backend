import React, { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Register = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const navigate = useNavigate()

  const handleRegister = async (e: any) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password
      })

      setSuccess("Account created! Redirecting to login...")
      setTimeout(() => navigate("/admin-login"), 1500)

    } catch (err: any) {
      setError(err.response?.data?.error || "Error creating account")
    }
  }

  return (
    <div className="pt-20 flex justify-center items-center min-h-screen">
      <div className="card p-6 w-full max-w-md text-center">
        <h1 className="text-3xl text-reaper-gold mb-4">Create Admin Account</h1>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Full name"
            className="w-full p-3 mb-4 bg-reaper-bone text-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 mb-4 bg-reaper-bone text-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 mb-4 bg-reaper-bone text-black"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="text-red-500 mb-2">{error}</p>}
          {success && <p className="text-green-500 mb-2">{success}</p>}

          <button className="btn-primary w-full" type="submit">
            Create Account
          </button>
        </form>

      </div>
    </div>
  )
}

export default Register
