import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Truck, Shield, Headphones } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

import { useStore } from "../store/useStore";
import ProductCard from "../components/common/ProductCard";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const Home = () => {
  const { products, fetchProducts } = useStore();
  const [loading, setLoading] = useState(true);

  // ---------------- LOAD PRODUCTS ----------------
  useEffect(() => {
    fetchProducts().finally(() => setLoading(false));
  }, [fetchProducts]);

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center text-reaper-gold text-2xl">
        Loading...
      </div>
    );
  }

  const featuredProducts = products.filter((p) => p.featured);

  const heroSlides = [
    {
      image:
        "https://images.pexels.com/photos/16013679/pexels-photo-16013679.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      title: "SHADOW COLLECTION",
      subtitle: "Embrace the Darkness",
      cta: "Shop Now",
    },
    {
      image:
        "https://images.pexels.com/photos/1735559/pexels-photo-1735559.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      title: "URBAN REBELLION",
      subtitle: "Street Style Redefined",
      cta: "Explore",
    },
    {
      image:
        "https://images.pexels.com/photos/5319393/pexels-photo-5319393.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
      title: "GRUNGE AESTHETIC",
      subtitle: "Vintage Meets Modern",
      cta: "Discover",
    },
  ];

  const features = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Free delivery on orders over EGP 2000",
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "Multiple secure payment options",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round the clock customer support",
    },
    {
      icon: Star,
      title: "Premium Quality",
      description: "High-quality materials and craftsmanship",
    },
  ];

  return (
    <div className="pt-16 lg:pt-20">

      {/* -------------------------------- HERO SECTION -------------------------------- */}
      <section className="relative h-screen">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          className="h-full"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-reaper-black/60" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-center max-w-4xl px-4"
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="mb-8"
                    >
                      <h1 className="text-6xl lg:text-8xl font-serif font-black text-reaper-gold mb-4">
                        THE REAPER
                      </h1>
                      <div className="w-24 h-1 bg-reaper-crimson mx-auto mb-6" />
                    </motion.div>

                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="text-4xl lg:text-6xl font-serif font-bold text-reaper-bone mb-4"
                    >
                      {slide.title}
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                      className="text-xl lg:text-2xl text-reaper-bone/80 mb-8"
                    >
                      {slide.subtitle}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.0 }}
                    >
                      <Link
                        to="/shop"
                        className="btn-primary text-lg px-8 py-4 inline-flex items-center"
                      >
                        <span>{slide.cta}</span>
                        <ArrowRight className="ml-2" size={20} />
                      </Link>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* -------------------------------- FEATURES -------------------------------- */}
      <section className="py-16 bg-reaper-charcoal">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-reaper-gold text-reaper-black rounded-full mb-4"
                >
                  <feature.icon size={24} />
                </motion.div>
                <h3 className="text-lg font-semibold text-reaper-bone mb-2">
                  {feature.title}
                </h3>
                <p className="text-reaper-bone/80">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------- FEATURED COLLECTION -------------------------------- */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-reaper-gold mb-4">
              Featured Collection
            </h2>
            <p className="text-xl text-reaper-bone/80 max-w-2xl mx-auto">
              Discover our most popular pieces, crafted for those who dare to stand out
            </p>
          </motion.div>

          {featuredProducts.length === 0 ? (
            <p className="text-center text-reaper-bone/60 text-xl">
              No featured products yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product, index) => (
                <ProductCard
                  key={product._id || product.id}
                  product={product}
                  index={index}
                />
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/shop"
              className="btn-secondary inline-flex items-center"
            >
              <span>View All Products</span>
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
