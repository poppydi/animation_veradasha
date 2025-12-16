import React from 'react';
import { motion } from 'framer-motion';
import styles from './PaymentSection.module.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 140, damping: 16 },
  },
};

const PaymentSection = () => {
  return (
    <motion.section
      className={styles.paymentSection}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {[
        { icon: '💳', title: 'Hasta 48 cuotas', link: 'Ver más' },
        { icon: '🏦', title: 'Transferencia desde tu banco', link: 'Ver más' },
        { icon: '💵', title: 'Paga en efectivo', link: 'Ver más' },
        { icon: '➕', title: 'Más medios de pago', link: 'Ver todos' },
      ].map((item) => (
        <motion.div
          key={item.title}
          className={styles.option}
          variants={itemVariants}
          whileHover={{ y: -4, scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          <div className={styles.icon}>{item.icon}</div>
          <div>
            <div className={styles.title}>{item.title}</div>
            <div className={styles.link}>{item.link}</div>
          </div>
        </motion.div>
      ))}
    </motion.section>
  );
};

export default PaymentSection;