import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { useStore } from '../../store/useStore'
import toast from 'react-hot-toast'

const NewsletterSignup = () => {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { addNewsletterEmail } = useStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      toast.error('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error('Please enter a valid email address')
      return
    }

    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      addNewsletterEmail(email)
      toast.success('Successfully subscribed to newsletter!')
      setEmail('')
    } catch (error) {
      toast.error('Failed to subscribe. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-reaper-bone/60" size={16} />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full pl-10 pr-4 py-2 bg-reaper-black border border-reaper-bone/20 text-reaper-bone placeholder-reaper-bone/60 focus:outline-none focus:border-reaper-gold transition-colors duration-300"
          disabled={isLoading}
        />
      </div>
      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        disabled={isLoading}
        className="btn-primary whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <div className="loading-spinner" />
        ) : (
          'Subscribe'
        )}
      </motion.button>
    </form>
  )
}

export default NewsletterSignup
