export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
}

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number
  content: string
  date: string
  image: string
}

export interface TeamMember {
  id: string
  name: string
  position: string
  experience: string
  certifications: string[]
  image: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface GalleryItem {
  id: string
  title: string
  category: string
  beforeImage: string
  afterImage: string
}
