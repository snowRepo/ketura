import { motion } from 'framer-motion'
import styles from './Button.module.css'

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    ...props
}) => {
    return (
        <motion.button
            className={`${styles.btn} ${styles[variant]} ${styles[size]} ${className}`}
            whileTap={{ scale: 0.96 }}
            whileHover={variant !== 'ghost' ? { scale: 1.02 } : {}}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    )
}

export default Button
