'use client'

import { useState } from 'react'

export default function LoginPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const res = await fetch('/api/auth', {
      method: 'POST',
      body: JSON.stringify({ password }),
      headers: { 'Content-Type': 'application/json' },
    })

    if (res.ok) {
      window.location.href = '/'
    } else {
      setError('Wrong password!')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white border-4 border-black rounded-xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full max-w-md">
        <h1 className="text-3xl font-black mb-2">🔒 LeadPilot</h1>
        <p className="font-bold text-gray-600 mb-6">Admin Dashboard Login</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full px-4 py-3 border-2 border-black rounded-lg font-bold text-lg bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          />
          
          {error && (
            <p className="text-red-600 font-bold text-sm">{error}</p>
          )}
          
          <button
            type="submit"
            className="w-full px-4 py-3 bg-black text-white border-2 border-black rounded-lg font-bold hover:bg-white hover:text-black transition-colors"
          >
            Login →
          </button>
        </form>
      </div>
    </div>
  )
}