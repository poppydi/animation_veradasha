import React from 'react';
import { motion } from 'framer-motion';
import styles from './PopularCategories.module.css';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 160, damping: 16 },
  },
};

const PopularCategories = () => {
  const categories = [
    { icon: 'img/svg.png', label: 'Carros, Motos y Otros' },
    { icon: 'img/svg-1.png', label: 'Computación' },
    { icon: 'img/svg-2.png', label: 'Ropa y Accesorios' },
    { icon: 'img/svg-3.png', label: 'Hogar y Muebles' },
    { icon: 'img/svg-4.png', label: 'Accesorios para Vehículos' },
    { icon: 'img/svg-5.png', label: 'Electrodomésticos' },
    { icon: 'img/svg-6.png', label: 'Cámaras y Accesorios' },
    { icon: 'img/svg-7.png', label: 'Celulares y Teléfonos' },
    { icon: 'img/svg-8.png', label: 'Belleza y Cuidado Personal' },
    { icon: 'img/svg-9.png', label: 'Deportes y Fitness' },
    { icon: 'img/svg-10.png', label: 'Electrónica, Audio y Video' },
    { icon: 'img/svg-11.png', label: 'Consolas y Videojuegos' },
    { icon: 'img/svg-12.png', label: 'Juegos y Juguetes' },
    { icon: 'img/svg-13.png', label: 'Herramientas' },
  ];

  return (
    <motion.div
      className={styles['popular-categories']}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <h3 className={styles['section-title']}>Categorías populares</h3>
      <div className={styles['categories-grid']}>
        {categories.map((cat, index) => (
          <motion.div
            key={index}
            className={styles['category-item']}
            variants={item}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 240, damping: 18 }}
          >
            <img src={cat.icon} alt={cat.label} className={styles['category-icon']} />
            <span className={styles['category-label']}>{cat.label}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PopularCategories;