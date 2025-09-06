"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Heart, ShoppingCart, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import ProductCard from "@/components/product-card"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import type { Product } from "@/lib/types"

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([])
  const { addToCart } = useCart()
  const { toast } = useToast()

  useEffect(() => {
    // Load wishlist from localStorage
    const stored = localStorage.getItem("wishlist")
    if (stored) {
      try {
        setWishlistItems(JSON.parse(stored))
      } catch (error) {
        console.error("Error loading wishlist:", error)
      }
    }
  }, [])

  const removeFromWishlist = (productId: string) => {
    const updatedWishlist = wishlistItems.filter((item) => item.id !== productId)
    setWishlistItems(updatedWishlist)
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist))

    toast({
      title: "Removed from favorites",
      description: "The product has been removed from your favorites",
    })
  }

  const addAllToCart = () => {
    wishlistItems.forEach((item) => {
      if (item.stock > 0) {
        addToCart({ ...item, quantity: 1 })
      }
    })

    toast({
      title: "Added to cart",
      description: `${wishlistItems.filter((item) => item.stock > 0).length} Items have been added to the cart`,
    })
  }

  const clearWishlist = () => {
    setWishlistItems([])
    localStorage.removeItem("wishlist")

    toast({
      title: "Favorites have been cleared",
      description: "All collections have been removed",
    })
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="container px-4 py-12 md:px-6 md:py-24">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <Heart className="h-16 w-16 text-muted-foreground" />
          <h1 className="text-2xl font-bold">Your favorites are empty</h1>
          <p className="text-muted-foreground max-w-md">Browse our products and click the heart icon to bookmark your favorite products</p>
          <Button asChild>
            <Link href="/products">Start shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Favorites</h1>
          <p className="text-muted-foreground">共 {wishlistItems.length} Product</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={addAllToCart} disabled={wishlistItems.every((item) => item.stock <= 0)}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add all to the cart
          </Button>
          <Button variant="outline" onClick={clearWishlist}>
            <Trash2 className="mr-2 h-4 w-4" />
            Clear favorites
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlistItems.map((product) => (
          <div key={product.id} className="relative">
            <ProductCard product={product} />
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2 h-8 w-8"
              onClick={() => removeFromWishlist(product.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
