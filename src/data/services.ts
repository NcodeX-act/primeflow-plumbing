import type { Service } from '@/types'

export const services: Service[] = [
  {
    id: 'emergency',
    title: 'Emergency Plumbing',
    description: '24/7 rapid response for burst pipes, major leaks, and plumbing emergencies that cannot wait.',
    icon: 'AlertCircle',
    features: ['24/7 Availability', '30-Minute Response', 'Emergency Repairs'],
  },
  {
    id: 'drain',
    title: 'Drain Cleaning',
    description: 'Professional drain cleaning services to clear clogs and keep your plumbing flowing smoothly.',
    icon: 'Droplets',
    features: ['Video Inspection', 'Hydro Jetting', 'Preventive Maintenance'],
  },
  {
    id: 'water-heater',
    title: 'Water Heater Repair',
    description: 'Expert repair and replacement of all water heater types including tankless systems.',
    icon: 'Flame',
    features: ['All Brands', 'Tank & Tankless', 'Energy Efficient'],
  },
  {
    id: 'leak',
    title: 'Leak Detection',
    description: 'Advanced leak detection technology to find hidden leaks without damaging your property.',
    icon: 'Search',
    features: ['Non-Invasive', 'Thermal Imaging', 'Acoustic Detection'],
  },
  {
    id: 'pipe',
    title: 'Pipe Repair',
    description: 'Complete pipe repair and replacement services using the latest trenchless technology.',
    icon: 'Pipette',
    features: ['Trenchless Repair', 'Repiping', 'Pipe Lining'],
  },
  {
    id: 'toilet',
    title: 'Toilet Plumbing',
    description: 'Professional toilet installation, repair, and replacement services for all brands.',
    icon: 'Home',
    features: ['Installation', 'Repairs', 'Upgrades'],
  },
  {
    id: 'sewer',
    title: 'Sewer Line Repair',
    description: 'Complete sewer line services including repair, replacement, and camera inspection.',
    icon: 'GitBranch',
    features: ['Camera Inspection', 'Trenchless Repair', 'Root Removal'],
  },
  {
    id: 'commercial',
    title: 'Commercial Plumbing',
    description: 'Comprehensive plumbing solutions for businesses of all sizes and industries.',
    icon: 'Building',
    features: ['24/7 Support', 'Preventive Maintenance', 'Emergency Response'],
  },
]
