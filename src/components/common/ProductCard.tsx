import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Eye } from 'lucide-react'
import { Product } from '../../types'
import { useStore } from '../../store/useStore'
import toast from 'react-hot-toast'

interface ProductCardProps {
  product: Product
  index?: number
  onQuickView?: () => void   // ⭐ مهم جداً للـ Quick View
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0, onQuickView }) => {
  const { addToWishlist, removeFromWishlist, isInWishlist, addToCart } = useStore()
  const inWishlist = isInWishlist(product._id || product.id)

  const imageSrc =
    product.image ||
    (product.images && product.images[0]) ||
    "/fallback.png"

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (inWishlist) {
      removeFromWishlist(product._id || product.id)
      toast.success('Removed from wishlist')
    } else {
      addToWishlist({
        productId: product._id || product.id,
        name: product.name,
        price: product.price,
        image: imageSrc
      })
      toast.success('Added to wishlist')
    }
  }

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    const availableSize = product.sizes?.find(size => size.available)
    const availableColor = product.colors?.find(color => color.available)
    
    if (!availableSize || !availableColor) {
      toast.error('Not available')
      return
    }

    addToCart({
      id: product._id || product.id,
      name: product.name,
      price: product.price,
      image: imageSrc,
      size: availableSize.name,
      color: availableColor.name,
      quantity: 1
    })

    toast.success('Added to cart')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group card hover-lift"
    >
      <Link to={`/product/${product._id || product.id}`} className="block">
        
        {/* IMAGE */}
        <div className="relative overflow-hidden image-zoom">
          <img
            src={imageSrc}
            alt={product.name}
            className="w-full h-64 sm:h-80 object-cover"
            loading="lazy"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-reaper-black/0 group-hover:bg-reaper-black/20 transition-all duration-300" />

          {/* ACTION BUTTONS */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            
            {/* Wishlist */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleWishlistToggle}
              className={`p-2 rounded-full transition-colors duration-300 ${
                inWishlist 
                  ? 'bg-reaper-crimson text-reaper-bone' 
                  : 'bg-reaper-bone/90 text-reaper-black hover:bg-reaper-gold'
              }`}
            >
              <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
            </motion.button>

            {/* Quick Add */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleQuickAdd}
              className="p-2 bg-reaper-bone/90 text-reaper-black hover:bg-reaper-gold rounded-full transition-colors duration-300"
            >
              <ShoppingCart size={16} />
            </motion.button>
          </div>

          {/* QUICK VIEW BUTTON */}
          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onQuickView?.()    // ⭐ مهم جداً
              }}
              className="bg-reaper-bone/90 text-reaper-black text-center py-2 font-semibold flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Eye size={16} />
              <span>Quick View</span>
            </motion.div>
          </div>

        </div>

        {/* TEXT */}
        <div className="p-4">
          <h3 className="font-semibold text-reaper-bone mb-2 group-hover:text-reaper-gold transition-colors duration-300">
            {product.name}
          </h3>

          <div className="flex items-center space-x-2 mb-2">
            <span className="text-reaper-gold font-bold">EGP {product.price}</span>
            {product.originalPrice && (
              <span className="text-reaper-bone/60 line-through text-sm">
                EGP {product.originalPrice}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between">
            
            {/* COLORS */}
            <div className="flex space-x-1">
              {product.colors?.slice(0, 3).map((color, idx) => (
                <div
                  key={idx}
                  className="w-4 h-4 rounded-full border border-reaper-bone/20"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
              {product.colors && product.colors.length > 3 && (
                <span className="text-xs text-reaper-bone/60 ml-1">
                  +{product.colors.length - 3}
                </span>
              )}
            </div>

            {/* SIZES */}
            <div className="text-xs text-reaper-bone/60">
              {(product.sizes?.filter(size => size.available).length || 0)} sizes
            </div>

          </div>
        </div>

      </Link>
    </motion.div>
  )
}

export default ProductCard
