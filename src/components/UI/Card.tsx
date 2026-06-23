import { motion } from 'framer-motion'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

const Card = ({ children, className = '', hover = true }: CardProps) => (
  <motion.div
    className={`bg-white rounded-2xl shadow-card overflow-hidden ${className}`}
    whileHover={hover ? { y: -8, boxShadow: '0 30px 60px rgba(7,27,52,0.2)' } : {}}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
)

export default Card
