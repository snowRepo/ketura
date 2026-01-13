import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import styles from './Hero.module.css'

const HERO_IMAGES = [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80'
]

const Hero = () => {
    const [index, setIndex] = useState(0)
    const navigate = useNavigate()

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % HERO_IMAGES.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className={styles.hero}>
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={index}
                    className={styles.background}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                >
                    <img
                        src={HERO_IMAGES[index]}
                        alt="Hero background"
                        className={styles.bgImage}
                    />
                </motion.div>
            </AnimatePresence>

            <div className={styles.overlay} />

            <div className={styles.content}>
                <motion.h1
                    className={styles.title}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Welcome to <span className={styles.highlight}>Ketura's Kitchen</span>
                </motion.h1>
                <motion.p
                    className={styles.subtitle}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    Discover the finest flavors delivered to your doorstep.
                </motion.p>
                <motion.button
                    className={styles.ctaBtn}
                    onClick={() => navigate('/menu')}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ delay: 0.9 }}
                >
                    Order Now
                </motion.button>
            </div>
        </div>
    )
}

export default Hero
