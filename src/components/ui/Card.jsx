import { motion } from 'framer-motion'
import styles from './Card.module.css'

const Card = ({ children, className = '', noPadding = false, hover = false, ...props }) => {
    return (
        <motion.div
            className={`${styles.card} ${className}`}
            style={{ padding: noPadding ? '0' : '1.5rem' }}
            whileHover={hover ? { y: -4, boxShadow: 'var(--shadow-lg)' } : {}}
            {...props}
        >
            {children}
        </motion.div>
    )
}

export default Card
