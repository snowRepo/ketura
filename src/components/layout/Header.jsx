import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { Search, Menu as MenuIcon, X, Info, Phone, UtensilsCrossed, Home } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSearch } from '../../context/SearchContext'
import { POPULAR_ITEMS } from '../../data/mock'
import Button from '../ui/Button'
import styles from './Header.module.css'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const { searchQuery, setSearchQuery } = useSearch()
    const navigate = useNavigate()

    const handleSearchToggle = () => {
        setIsSearchOpen(!isSearchOpen)
        if (isSearchOpen) {
            setSearchQuery('')
        }
    }

    const handleResultClick = (id) => {
        navigate(`/product/${id}`)
        setSearchQuery('')
        setIsSearchOpen(false)
    }

    const filteredResults = searchQuery.length > 0
        ? POPULAR_ITEMS.filter(item =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 5) // Limit to 5 results
        : []

    return (
        <>
            <header className={styles.header}>
                <div className={styles.left}>
                    <button className={styles.menuBtn} onClick={() => setIsMenuOpen(true)}>
                        <MenuIcon size={24} />
                    </button>

                </div>

                <div className={`${styles.actions} ${isSearchOpen ? styles.searchActive : ''}`}>
                    <div className={styles.searchWrapper}>
                        <AnimatePresence>
                            {isSearchOpen && (
                                <div className={styles.searchContainer}>
                                    <motion.input
                                        initial={{ width: 0, opacity: 0, originX: 1 }}
                                        animate={{ width: 240, opacity: 1 }}
                                        exit={{ width: 0, opacity: 0 }}
                                        transition={{
                                            duration: 0.3,
                                            ease: [0.4, 0, 0.2, 1]
                                        }}
                                        type="text"
                                        placeholder="Search meals..."
                                        className={styles.searchInput}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        autoFocus
                                    />

                                    <AnimatePresence>
                                        {searchQuery.length > 0 && (
                                            <motion.div
                                                className={styles.resultsDropdown}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                            >
                                                {filteredResults.length > 0 ? (
                                                    filteredResults.map(item => (
                                                        <div
                                                            key={item.id}
                                                            className={styles.resultItem}
                                                            onClick={() => handleResultClick(item.id)}
                                                        >
                                                            <img src={item.image} alt={item.title} className={styles.resultImg} />
                                                            <div className={styles.resultInfo}>
                                                                <span className={styles.resultTitle}>{item.title}</span>
                                                                <span className={styles.resultPrice}>${item.price.toFixed(2)}</span>
                                                            </div>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className={styles.noResults}>No matches found</div>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}
                        </AnimatePresence>
                        <Button
                            variant="ghost"
                            size="sm"
                            className={styles.iconBtn}
                            onClick={handleSearchToggle}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={isSearchOpen ? 'close' : 'search'}
                                    initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                    exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                                    transition={{ duration: 0.2 }}
                                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                >
                                    {isSearchOpen ? <X size={22} /> : <Search size={22} />}
                                </motion.div>
                            </AnimatePresence>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Drawer */}
            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        <motion.div
                            className={styles.overlay}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMenuOpen(false)}
                        />
                        <motion.div
                            className={styles.drawer}
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        >
                            <div className={styles.drawerHeader}>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) => `${styles.logo} ${isActive ? styles.activeLogo : ''}`}
                                    onClick={() => setIsMenuOpen(false)}
                                    end
                                >
                                    <Home size={24} />
                                    <span className={styles.logoText}>Home</span>
                                </NavLink>
                                <button className={styles.closeBtn} onClick={() => setIsMenuOpen(false)}>
                                    <X size={24} />
                                </button>
                            </div>

                            <nav className={styles.drawerNav}>
                                <NavLink
                                    to="/menu"
                                    className={({ isActive }) => `${styles.navLink} ${isActive ? styles.activeNavLink : ''}`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <UtensilsCrossed size={20} /> Order Now
                                </NavLink>
                                <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); setIsMenuOpen(false) }}>
                                    <Info size={20} /> About Us
                                </a>
                                <a href="#" className={styles.navLink} onClick={(e) => { e.preventDefault(); setIsMenuOpen(false) }}>
                                    <Phone size={20} /> Contact
                                </a>
                            </nav>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}

export default Header
