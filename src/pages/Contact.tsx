import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react'
import toast from 'react-hot-toast'

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

// ==== TikTok Icon ====
const TikTokIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48" fill="currentColor">
    <path d="M42 12.209a10.019 10.019 0 01-6.019-1.792 10.024 10.024 0 01-3.504-4.021A10.102 10.102 0 0131.828 3H24v28a5 5 0 11-5-5 5.04 5.04 0 011.75.314V19.69A10 10 0 1024 41V16.086a14.11 14.11 0 005.172 3.457A14.083 14.083 0 0036 20.8v-8.591z" />
  </svg>
);

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>()

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      toast.success('Message sent successfully!')
      reset()
    } catch {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: ['Online Store', 'Cairo Governorate']
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+20 1026283644', '+20 1028125540']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@thereaper.com', 'info@thereaper.com']
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Open 24/7 — Available Anytime']

    }
  ]

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/xreaperxx12/', label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61584395430419&viewas=&show_switched_toast=false&show_switched_tooltip=false&is_tour_dismissed=false&is_tour_completed=false&show_podcast_settings=false&show_community_review_changes=false&should_open_composer=false&badge_type=NEW_MEMBER&show_community_rollback_toast=false&show_community_rollback=false&show_follower_visibility_disclosure=false&bypass_exit_warning=true', label: 'Facebook', color: 'hover:text-blue-500' },
    { icon: TikTokIcon, href: 'https://www.tiktok.com/@1the.reaperxx7?lang=en', label: 'TikTok', color: 'hover:text-white' },
  ]

  const handleWhatsAppClick = () => {
    const phoneNumber = '201026823644'
    const message = 'Hello! I have a question about THE REAPER products.'
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <div className="pt-16 lg:pt-20">

      {/* HERO */}
      <section className="py-20 bg-gradient-to-r from-reaper-black via-reaper-charcoal to-reaper-black text-center">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-5xl font-serif font-bold text-reaper-gold mb-4">
          Get In Touch
        </motion.h1>
        <p className="text-reaper-bone/80 max-w-2xl mx-auto">
          Have questions about our products? Want to collaborate? We're here for you.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* LEFT — FORM */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card p-8">
          <h2 className="text-3xl font-serif font-bold text-reaper-gold mb-6">
            Send us a Message
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            {/* NAME + EMAIL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-reaper-bone mb-2 block">Name *</label>
                <input {...register('name', { required: 'Name is required' })} className="input" placeholder="Your name" />
                {errors.name && <p className="text-reaper-crimson text-sm">{errors.name.message}</p>}
              </div>

              <div>
                <label className="text-reaper-bone mb-2 block">Email *</label>
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' }
                  })}
                  type="email"
                  className="input"
                  placeholder="your@email.com"
                />
                {errors.email && <p className="text-reaper-crimson text-sm">{errors.email.message}</p>}
              </div>
            </div>

            {/* SUBJECT */}
            <div>
              <label className="text-reaper-bone mb-2 block">Subject *</label>
              <select {...register('subject', { required: 'Subject is required' })} className="input">
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="product">Product Question</option>
                <option value="order">Order Support</option>
                <option value="collab">Collaboration</option>
                <option value="other">Other</option>
              </select>
              {errors.subject && <p className="text-reaper-crimson text-sm">{errors.subject.message}</p>}
            </div>

            {/* MESSAGE */}
            <div>
              <label className="text-reaper-bone mb-2 block">Message *</label>
              <textarea {...register('message', { required: 'Message is required' })} className="input h-32" placeholder="Tell us how we can help you..." />
              {errors.message && <p className="text-reaper-crimson text-sm">{errors.message.message}</p>}
            </div>

            {/* BUTTON */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.03 }}
              className="w-full btn-primary flex justify-center items-center space-x-2 disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <div className="loading-spinner"></div>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Mail size={20} />
                  <span>Send Message</span>
                </>
              )}
            </motion.button>

          </form>
        </motion.div>

        {/* RIGHT — INFO */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">

          {/* CONTACT INFO CARD */}
          <div className="card p-8">
            <h2 className="text-2xl font-serif font-bold text-reaper-gold mb-4">Contact Information</h2>

            {contactInfo.map((info, i) => (
              <div key={i} className="flex space-x-4 mb-4">
                <div className="w-12 h-12 bg-reaper-gold/10 flex items-center justify-center rounded-full">
                  <info.icon size={20} className="text-reaper-gold" />
                </div>
                <div>
                  <p className="text-reaper-bone font-semibold">{info.title}</p>
                  {info.details.map((d, j) => (
                    <p key={j} className="text-reaper-bone/80 text-sm">{d}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* WHATSAPP */}
          <div className="card p-8">
            <h3 className="text-xl font-semibold text-reaper-gold mb-4">Quick Contact</h3>
            <p className="text-reaper-bone/80 mb-6">Reach us on WhatsApp for faster response.</p>

            <motion.button
              onClick={handleWhatsAppClick}
              whileHover={{ scale: 1.03 }}
              className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-none flex items-center justify-center space-x-2"
            >
              <MessageCircle size={20} />
              <span>Chat on WhatsApp</span>
            </motion.button>
          </div>

          {/* SOCIAL */}
          <div className="card p-8">
            <h3 className="text-xl font-semibold text-reaper-gold mb-4">Follow Us</h3>
            <p className="text-reaper-bone/80 mb-6">Stay connected for updates and drops.</p>

            <div className="flex space-x-4">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  className={`p-3 bg-reaper-black rounded-full ${social.color} hover:bg-reaper-charcoal text-reaper-bone`}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  )
}

export default Contact
