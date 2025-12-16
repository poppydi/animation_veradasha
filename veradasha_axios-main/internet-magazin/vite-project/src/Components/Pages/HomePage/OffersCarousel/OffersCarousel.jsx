import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import styles from './OffersCarousel.module.css';

const OffersCarousel = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          'https://torguisam.ru/api/product/oksei-all-products'
        );
        const firstFive = response.data.reverse().slice(0,6);
        setProducts(firstFive);
        setLoading(false);
      } catch (err) {
        setError('Не удалось загрузить товары');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className={styles.offersSection}>
        <h2>Ofertas</h2>
        <div className={styles.loading}>Загрузка...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.offersSection}>
        <h2>Ofertas</h2>
        <div className={styles.error}>Ошибка: {error}</div>
      </section>
    );
  }

  return (
    <motion.section
      className={styles.offersSection}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className={styles.header}>
        <h2>Ofertas</h2>
        <a href="#" className={styles.viewAll}>Ver todas</a>
      </div>

      <div className={styles.carouselContainer}>
        <button className={styles.navButton} aria-label="Previous">
          <span>‹</span>
        </button>

        <div className={styles.productsGrid}>
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className={styles.productCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              {product.image && product.image ? (
                <img
                  src={product.image}
                  alt={product.name || `Producto ${product.id}`}
                  className={styles.productImage}
                />
              ) : (
                <div className={styles.placeholder}>No image</div>
              )}
              <h3 className={styles.productName}>{product.name || 'Без названия'}</h3>
              <p className={styles.productDescription}>
                {product.description && product.description.length > 80
                  ? product.description.substring(0, 80) + '...'
                  : product.description || 'Описание отсутствует'}
              </p>
            </motion.div>
          ))}
        </div>

        <button className={styles.navButton} aria-label="Next">
          <span>›</span>
        </button>
      </div>
    </motion.section>
  );
};

export default OffersCarousel;