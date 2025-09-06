"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { ShoppingCart, Star, Eye, Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { useCart } from "@/lib/cart-context"
import type { Product } from "@/lib/types"
import { brands } from "@/lib/data"

interface ProductCardProps {
  product: Product
  viewMode?: "grid" | "list"
}

export default function ProductCard({ product, viewMode = "grid" }: ProductCardProps) {
  const { toast } = useToast()
  const { addToCart } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    addToCart({
      ...product,
      quantity: 1,
    })

    toast({
      title: "Added to cart",
      description: `${product.name} Added to your cart`,
    })
  }

  const getBrandName = (brandId: string) => {
    return brands.find((brand) => brand.id === brandId)?.name || brandId
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
      />
    ))
  }

  if (viewMode === "list") {
    return (
      <Link href={`/products/${product.id}`}>
        <div className="group relative overflow-hidden rounded-lg border p-4 hover:shadow-md transition-shadow">
          <div className="flex gap-4">
            <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden rounded-md bg-muted">
              <Image
                src={product.image || "/placeholder.svg?height=400&width=400"}
                alt={product.name}
                width={96}
                height={96}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
              {product.stock <= 0 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white text-xs font-medium">out of stock</span>
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-sm truncate">{product.name}</h3>
                    {product.isNew && (
                      <Badge variant="secondary" className="text-xs">
                        New
                      </Badge>
                    )}
                    {product.isFeatured && (
                      <Badge variant="default" className="text-xs">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">{getBrandName(product.brand)}</p>
                  <div className="flex items-center gap-1 mb-2">
                    {renderStars(product.rating)}
                    <span className="text-xs text-muted-foreground ml-1">({product.rating})</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{product.description}</p>
                </div>
                <div className="flex flex-col items-end gap-2 ml-4">
                  <span className="font-semibold text-lg">${product.price.toFixed(2)}</span>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={handleAddToCart}
                    disabled={product.stock <= 0}
                  >
                    <ShoppingCart className="mr-1 h-3 w-3" />
                    add to the cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/products/${product.id}`}>
      <div className="group relative overflow-hidden rounded-lg border hover:shadow-lg transition-shadow">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image || "/placeholder.svg?height=400&width=400"}
            alt={product.name}
            width={400}
            height={400}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <Badge variant="secondary" className="text-xs">
                New
              </Badge>
            )}
            {product.isFeatured && (
              <Badge variant="default" className="text-xs">
                Featured
              </Badge>
            )}
          </div>
          {product.stock <= 0 && (
            <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded">
              out of stock
            </div>
          )}
          <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {product.stock > 0 && (
              <>
                <Button variant="secondary" size="icon" className="h-8 w-8">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon" className="h-8 w-8">
                  <Eye className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate">{product.name}</h3>
              <p className="text-sm text-muted-foreground">{getBrandName(product.brand)}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 mb-2">
            {renderStars(product.rating)}
            <span className="text-sm text-muted-foreground ml-1">({product.rating})</span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
          <div className="flex flex-wrap gap-1 mb-3">
            {product.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold text-lg">${product.price.toFixed(2)}</span>
            <Button
              variant="secondary"
              size="sm"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
            >
              <ShoppingCart className="mr-1 h-4 w-4" />
              add to the cart
            </Button>
          </div>
          {product.stock > 0 && product.stock <= 5 && (
            <p className="text-xs text-orange-600 mt-2">Only left {product.stock} Parts</p>
          )}
        </div>
      </div>
    </Link>
  )
}
