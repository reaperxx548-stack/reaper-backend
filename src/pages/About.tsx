import React from 'react'
import { motion } from 'framer-motion'
import { Target, Eye, Award, Users } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Authenticity',
      description: 'We create genuine pieces that reflect the raw spirit of street culture and rebellion.'
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Premium materials and meticulous craftsmanship in every piece we create.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a movement of fearless individuals who dare to express themselves.'
    },
    {
      icon: Eye,
      title: 'Vision',
      description: 'Redefining streetwear by blending vintage aesthetics with modern rebellion.'
    }
  ]

  const timeline = [
    {
      year: '2020',
      title: 'The Beginning',
      description: 'Founded in the streets of Cairo with a vision to create authentic streetwear for rebels.'
    },
    {
      year: '2021',
      title: 'First Collection',
      description: 'Launched our signature Shadow Collection, featuring heavyweight hoodies and distressed details.'
    },
    {
      year: '2022',
      title: 'Growing Movement',
      description: 'Expanded across Egypt, building a community of fearless individuals who embrace our aesthetic.'
    },
    {
      year: '2023',
      title: 'Digital Revolution',
      description: 'Launched our online platform, bringing THE REAPER experience to customers nationwide.'
    },
    {
      year: '2024',
      title: 'Future Vision',
      description: 'Continuing to push boundaries and redefine what streetwear means in the modern world.'
    }
  ]

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/6485526/pexels-photo-6485526.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="About THE REAPER"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-reaper-black/70" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative text-center max-w-4xl px-4"
        >
          <h1 className="text-6xl lg:text-8xl font-serif font-black text-reaper-gold mb-6">
            THE REAPER
          </h1>
          <div className="w-24 h-1 bg-reaper-crimson mx-auto mb-8" />
          <p className="text-2xl lg:text-3xl text-reaper-bone mb-8">
            Born from Rebellion, Forged in the Streets
          </p>
          <p className="text-lg text-reaper-bone/80 max-w-2xl mx-auto">
            We don't just make clothes. We craft statements. Every piece tells a story 
            of defiance, authenticity, and the courage to stand apart from the crowd.
          </p>
        </motion.div>
      </section>

      {/* Brand Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-reaper-gold mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-reaper-bone/80">
                <p>
                  THE REAPER was born in the underground scenes of Cairo, where creativity 
                  meets rebellion and authenticity reigns supreme. We started as a small 
                  collective of artists, designers, and dreamers who refused to conform 
                  to mainstream fashion.
                </p>
                <p>
                  Our founder, inspired by the raw energy of street culture and the 
                  timeless appeal of vintage aesthetics, set out to create something 
                  different. Something real. Something that spoke to the souls of those 
                  who dare to be different.
                </p>
                <p>
                  Today, THE REAPER stands as more than just a clothing brand. We're a 
                  movement, a community, a voice for the fearless. Every stitch, every 
                  design, every piece we create carries the spirit of rebellion and the 
                  promise of authenticity.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://cdn.discordapp.com/attachments/1349317979141308448/1444706885176524922/IMG-20251128-WA0013.jpg?ex=692dafa2&is=692c5e22&hm=d7347c4ef5baa779691d528309fff7073e996e5f63238534a8898626e6d3e4a5&"
                alt="THE REAPER Story"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-reaper-black/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-reaper-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-reaper-gold mb-6">
              Our Values
            </h2>
            <p className="text-xl text-reaper-bone/80 max-w-3xl mx-auto">
              These principles guide everything we do, from design to production to community building.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-reaper-gold text-reaper-black rounded-full mb-6"
                >
                  <value.icon size={24} />
                </motion.div>
                <h3 className="text-xl font-semibold text-reaper-bone mb-4">
                  {value.title}
                </h3>
                <p className="text-reaper-bone/80">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-reaper-gold mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-reaper-bone/80 max-w-3xl mx-auto">
              From humble beginnings to a growing movement, here's how THE REAPER evolved.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-reaper-gold/20" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="card p-6">
                      <div className="text-2xl font-bold text-reaper-gold mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-semibold text-reaper-bone mb-3">
                        {item.title}
                      </h3>
                      <p className="text-reaper-bone/80">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-reaper-gold rounded-full border-4 border-reaper-black" />
                  </div>

                  <div className="w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gradient-to-r from-reaper-crimson to-reaper-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-reaper-bone mb-8">
              Our Mission
            </h2>
            <p className="text-xl lg:text-2xl text-reaper-bone/90 leading-relaxed">
              To empower individuals to express their authentic selves through bold, 
              uncompromising streetwear that challenges conventions and celebrates 
              the beauty of rebellion. We create more than clothes—we craft identities 
              for the fearless.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-reaper-gold mb-6">
              The Rebels Behind THE REAPER
            </h2>
            <p className="text-xl text-reaper-bone/80 max-w-3xl mx-auto">
              Meet the creative minds and passionate individuals who bring THE REAPER vision to life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Zakaria Yousri',
                role: 'Founder & Creative Director',
                image: 'https://cdn.discordapp.com/attachments/1349317979141308448/1444717958919098450/IMG-20251130-WA0056.jpg?ex=692db9f2&is=692c6872&hm=5f74faea5deef655b88984770d1a0c4b0e9d734961c854f7341432229dd1adf3&'
              },
              {
                name: 'Hossam Ayman',
                role: 'Head of Design',
                image: 'https://cdn.discordapp.com/attachments/1349317979141308448/1444714424861593710/IMG-20251130-WA0031.jpg?ex=692db6a8&is=692c6528&hm=87444755939f74d6824adcb4b39c6534b81b33c047319efeaddeed9cb6e2476f&'
              },
              {
                name: 'Mjeed Gamal',
                role: 'Brand Manager',
                image: 'https://cdn.discordapp.com/attachments/1349317979141308448/1444704232526708876/IMG-20251130-WA0026.jpg?ex=692dad2a&is=692c5baa&hm=36958b259729ef3cc731ffa6db9db84f365dc22711dac39f8cc64e45ca7eff66&'
              }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative mb-6 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-reaper-black/60 to-transparent" />
                </div>
                <h3 className="text-xl font-semibold text-reaper-bone mb-2">
                  {member.name}
                </h3>
                <p className="text-reaper-gold">
                  {member.role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
