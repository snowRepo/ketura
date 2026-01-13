import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './Header'
import BottomNav from './BottomNav'
import styles from './Layout.module.css'

const Layout = () => {
    const location = useLocation()

    return (
        <div className={styles.layout}>
            <Header />
            <main className={styles.main}>
                {/* Page Transition Wrapper */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={styles.pageContent}
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>
                <footer className={styles.footer}>
                    <p>&copy; 2026 Ketura's Kitchen - All Rights Reserved</p>
                </footer>
            </main>
            <BottomNav />
        </div>
    )
}

export default Layout
