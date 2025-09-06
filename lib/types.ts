export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  categoryName: string
  stock: number
  brand: string
  rating: number
  tags: string[]
  isNew?: boolean
  isFeatured?: boolean
}

export interface CartItem extends Product {
  quantity: number
}

export interface Category {
  id: string
  name: string
}

export interface Brand {
  id: string
  name: string
}
