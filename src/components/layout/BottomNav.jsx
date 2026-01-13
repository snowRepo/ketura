import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Utensils, ShoppingBag, User } from 'lucide-react'
import styles from './BottomNav.module.css'

const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Utensils, label: 'Menu', path: '/menu' },
    { icon: ShoppingBag, label: 'Cart', path: '/cart' },
    { icon: User, label: 'Profile', path: '/profile' },
]

const BottomNav = () => {
    return (
        <nav className={styles.nav}>
            <div className={styles.container}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                    >
                        {({ isActive }) => (
                            <motion.div
                                className={styles.iconWrapper}
                                whileTap={{ scale: 0.8 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                            >
                                <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                                <span className={styles.label}>{item.label}</span>
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-indicator"
                                        className={styles.indicator}
                                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </motion.div>
                        )}
                    </NavLink>
                ))}
            </div>
        </nav>
    )
}

export default BottomNav
