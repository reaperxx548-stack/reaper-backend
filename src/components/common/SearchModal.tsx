import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../../store/useStore'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('')
  const { products } = useStore()

  // ---------------- SAFE FILTER ----------------
  const filteredProducts = products.filter(product => {
    const name = product?.name ?? ''
    const category = product?.category ?? ''

    return (
      name.toLowerCase().includes(query.toLowerCase()) ||
      category.toLowerCase().includes(query.toLowerCase())
    )
  })

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-reaper-black/90 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="max-w-2xl mx-auto mt-20 bg-reaper-charcoal border border-reaper-bone/20 rounded-none overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-reaper-gold">Search Products</h2>
                <button
                  onClick={onClose}
                  className="p-2 text-reaper-bone hover:text-reaper-gold transition-colors duration-300"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-reaper-bone/60" size={20} />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for products..."
                  className="w-full pl-10 pr-4 py-3 bg-reaper-black border border-reaper-bone/20 text-reaper-bone placeholder-reaper-bone/60 focus:outline-none focus:border-reaper-gold transition-colors duration-300"
                  autoFocus
                />
              </div>

              {/* RESULTS */}
              {query && (
                <div className="max-h-96 overflow-y-auto">
                  {filteredProducts.length > 0 ? (
                    <div className="space-y-3">
                      {filteredProducts.slice(0, 5).map((product) => (
                        <Link
                          key={product?._id || product?.id}
                          to={`/product/${product?._id || product?.id}`}
                          onClick={onClose}
                          className="flex items-center space-x-4 p-3 hover:bg-reaper-black/50 transition-colors duration-300 rounded-none"
                        >
                          <img
                            src={
                              product?.images?.[0] ||
                              product?.image ||
                              "/fallback.png"
                            }
                            alt={product?.name || 'Product'}
                            className="w-12 h-12 object-cover"
                          />

                          <div>
                            <h3 className="text-reaper-bone font-medium">
                              {product?.name || "Unnamed Product"}
                            </h3>
                            <p className="text-reaper-gold text-sm">
                              EGP {product?.price || 0}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-reaper-bone/60">
                        No products found for "{query}"
                      </p>
                    </div>
                  )}
                </div>
              )}

              {!query && (
                <div className="text-center py-8">
                  <p className="text-reaper-bone/60">
                    Start typing to search for products...
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default SearchModal
