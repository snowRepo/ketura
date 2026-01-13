import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Star, Flame, Phone, MessageCircle } from 'lucide-react'
import Button from '../components/ui/Button'
import { POPULAR_ITEMS, CONTACT_INFO } from '../data/mock'

import styles from './ProductDetails.module.css'

const ProductDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [quantity, setQuantity] = useState(1)

    // Mock finding item (in real app, use query/context)
    const item = POPULAR_ITEMS.find(i => i.id === Number(id))

    if (!item) return <div className="container">Item not found</div>

    const totalPrice = item.price * quantity

    const handleCall = () => {
        window.location.href = `tel:${CONTACT_INFO.phone}`
    }

    const handleWhatsApp = () => {
        const text = encodeURIComponent(CONTACT_INFO.messageTemplate(item.title, quantity, totalPrice))
        window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${text}`, '_blank')
    }

    return (
        <div className={styles.container}>
            {/* Header Image Area */}
            <div className={styles.imageHeader}>
                <Button
                    variant="ghost"
                    className={styles.backBtn}
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft size={24} />
                </Button>
                <motion.div
                    className={styles.imageWrapper}
                    layoutId={`image-container-${item.id}`}
                >
                    <motion.img
                        layoutId={`image-${item.id}`}
                        src={item.image}
                        alt={item.title}
                        className={styles.image}
                    />
                </motion.div>
                <div className={styles.overlay} />
            </div>

            {/* Content Sheet */}
            <motion.div
                className={styles.content}
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
            >
                <div className={styles.titleRow}>
                    <h1 className={styles.title}>{item.title}</h1>
                    <span className={styles.price}>${item.price.toFixed(2)}</span>
                </div>

                <div className={styles.metaRow}>
                    <span className={styles.metaItem}><Star size={16} fill="orange" stroke="orange" /> {item.rating}</span>
                    <span className={styles.metaItem}><Clock size={16} /> 20-30 min</span>
                    <span className={styles.metaItem}><Flame size={16} color="red" /> 450 kcal</span>
                </div>

                <div className={styles.description}>
                    <h3>Description</h3>
                    <p>{item.description} Made with premium ingredients sourced locally. Perfect for a quick lunch or dinner.</p>
                </div>

                <div className={styles.extras}>
                    <h3>Add-ons</h3>
                    <div className={styles.addonRow}>
                        <label className={styles.addon}>
                            <input type="checkbox" /> Extra Cheese (+$1.00)
                        </label>
                        <label className={styles.addon}>
                            <input type="checkbox" /> Spicy Sauce (+$0.50)
                        </label>
                        <label className={styles.addon}>
                            <input type="checkbox" /> Extra Sauce (+$0.50)
                        </label>
                        <label className={styles.addon}>
                            <input type="checkbox" /> Bacon (+$2.00)
                        </label>
                    </div>
                </div>
            </motion.div>

            {/* Sticky contact Footer */}
            <div className={styles.footer}>
                <div className={styles.qtyContainer}>
                    <Button
                        variant="secondary"
                        size="sm"
                        className={styles.qtyBtn}
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >-</Button>
                    <span className={styles.qtyValue}>{quantity}</span>
                    <Button
                        variant="secondary"
                        size="sm"
                        className={styles.qtyBtn}
                        onClick={() => setQuantity(quantity + 1)}
                    >+</Button>
                </div>

                <div className={styles.divider} />

                <div className={styles.actionButtons}>
                    <Button
                        className={styles.minimalCallBtn}
                        onClick={handleCall}
                    >
                        <Phone size={18} /> Call
                    </Button>
                    <Button
                        className={styles.minimalWhatsappBtn}
                        onClick={handleWhatsApp}
                    >
                        <MessageCircle size={20} /> WhatsApp — ${totalPrice.toFixed(2)}
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails
