import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Search } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { CATEGORIES, POPULAR_ITEMS } from '../data/mock'
import { useSearch } from '../context/SearchContext'
import styles from './Menu.module.css'

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState('all')
    const { searchQuery } = useSearch()

    // Filter items based on category and search
    const filteredItems = useMemo(() => {
        return POPULAR_ITEMS.filter(item => {
            const matchesCategory = activeCategory === 'all' || item.category === activeCategory
            const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.description.toLowerCase().includes(searchQuery.toLowerCase())
            return matchesCategory && matchesSearch
        })
    }, [activeCategory, searchQuery])

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Full Menu</h1>
                <p className={styles.subtitle}>Explore our delicious offerings</p>
                {searchQuery && (
                    <p className={styles.searchStatus}>Showing results for "{searchQuery}"</p>
                )}
            </header>

            {/* Categories */}
            <section className={styles.categories}>
                <div className={styles.scrollSnap}>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat.id}
                            className={`${styles.pill} ${activeCategory === cat.id ? styles.activePill : ''}`}
                            onClick={() => setActiveCategory(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </section>

            {/* Menu Grid */}
            <section className={styles.gridSection}>
                <div className={styles.grid}>
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                            <Link key={item.id} to={`/product/${item.id}`} style={{ textDecoration: 'none' }}>
                                <Card className={styles.foodCard} hover noPadding>
                                    <motion.div className={styles.imageWrapper} layoutId={`image-container-${item.id}`}>
                                        <motion.img
                                            layoutId={`image-${item.id}`}
                                            src={item.image}
                                            alt={item.title}
                                            className={styles.image}
                                            loading="lazy"
                                        />
                                    </motion.div>
                                    <div className={styles.content}>
                                        <h3 className={styles.foodTitle}>{item.title}</h3>
                                        <span className={styles.rating}>⭐ {item.rating}</span>
                                        <p className={styles.desc}>{item.description}</p>
                                        <div className={styles.footer}>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className={styles.exploreBtn}
                                            >
                                                Explore
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        ))
                    ) : (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '2rem', color: '#888' }}>
                            No items found matching your search.
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}

export default Menu
