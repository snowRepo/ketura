import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Sparkles, Clock, ChefHat } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Hero from '../components/home/Hero'
import { POPULAR_ITEMS } from '../data/mock'
import { useSearch } from '../context/SearchContext'
import styles from './Home.module.css'

const Home = () => {
    const { searchQuery } = useSearch()

    const filteredItems = POPULAR_ITEMS.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className={styles.container}>
            <Hero />

            {/* Popular Items Grid */}
            <section className={styles.gridSection}>
                <h2 className={styles.sectionTitle}>
                    {searchQuery ? `Search Results for "${searchQuery}"` : 'Featured Meals'}
                </h2>
                <div className={styles.grid}>
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                            <Link key={item.id} to={`/product/${item.id}`} style={{ textDecoration: 'none' }}>
                                <Card className={styles.foodCard} hover>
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
                                        <div className={styles.header}>
                                            <h3 className={styles.foodTitle}>{item.title}</h3>
                                            <span className={styles.rating}>⭐ {item.rating}</span>
                                        </div>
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
                        <div className={styles.noResults}>
                            No meals found matching "{searchQuery}"
                        </div>
                    )}
                </div>
            </section>

            {/* Why Choose Us */}
            <section className={styles.featuresSection}>
                <h2 className={styles.sectionTitle}>Why Choose Us?</h2>
                <div className={styles.featuresGrid}>
                    <Card className={styles.featureCard} noPadding>
                        <div className={styles.featureContent}>
                            <div className={styles.iconWrapper}>
                                <Sparkles size={32} color="var(--primary)" />
                            </div>
                            <h3 className={styles.featureTitle}>Quality Food</h3>
                            <p className={styles.featureDesc}>Premium ingredients sourced directly from local farmers for the best taste.</p>
                        </div>
                    </Card>

                    <Card className={styles.featureCard} noPadding>
                        <div className={styles.featureContent}>
                            <div className={styles.iconWrapper}>
                                <Clock size={32} color="var(--primary)" />
                            </div>
                            <h3 className={styles.featureTitle}>Fast Delivery</h3>
                            <p className={styles.featureDesc}>Hot and fresh meals delivered to your doorstep in 30 minutes or less.</p>
                        </div>
                    </Card>

                    <Card className={styles.featureCard} noPadding>
                        <div className={styles.featureContent}>
                            <div className={styles.iconWrapper}>
                                <ChefHat size={32} color="var(--primary)" />
                            </div>
                            <h3 className={styles.featureTitle}>Master Chefs</h3>
                            <p className={styles.featureDesc}>Crafted by passionate culinary experts with years of experience.</p>
                        </div>
                    </Card>
                </div>
            </section>

            {/* Call to Action */}
            <section className={styles.ctaSection}>
                <div className={styles.ctaContent}>
                    <h2 className={styles.ctaTitle}>Hungry? We've got you covered.</h2>
                    <p className={styles.ctaText}>Explore our diverse menu and order your favorites now.</p>
                    <Link to="/menu">
                        <Button size="lg" className={styles.ctaBtn}>
                            Order Now
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Home
