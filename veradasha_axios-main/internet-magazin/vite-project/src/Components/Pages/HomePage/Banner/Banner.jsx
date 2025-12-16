
import React from 'react';
import { motion } from 'framer-motion';
import styles from './Banner.module.css';

const PromoBanner = () => {
  return (
    <motion.div
      className={styles.banner}
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className={styles.pagination}>
        {[0, 1, 2, 3, 4].map((dot) => (
          <motion.span
            key={dot}
            className={dot === 0 ? styles.dotActive : styles.dot}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default PromoBanner;