"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Clock, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/types"

interface RecentlyViewedProps {
  currentProductId?: string
}

export default function RecentlyViewed({ currentProductId }: RecentlyViewedProps) {
  const [recentProducts, setRecentProducts] = useState<Product[]>([])

  useEffect(() => {
    // Load recently viewed products from localStorage
    const stored = localStorage.getItem("recentlyViewed")
    if (stored) {
      try {
        const products = JSON.parse(stored)
        setRecentProducts(products.filter((p: Product) => p.id !== currentProductId).slice(0, 4))
      } catch (error) {
        console.error("Error loading recently viewed products:", error)
      }
    }
  }, [currentProductId])

  const clearRecentlyViewed = () => {
    localStorage.removeItem("recentlyViewed")
    setRecentProducts([])
  }

  if (recentProducts.length === 0) {
    return null
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Views
        </CardTitle>
        <Button variant="ghost" size="sm" onClick={clearRecentlyViewed}>
          <X className="h-4 w-4" />
          Clear
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {recentProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <div className="group space-y-2">
                <div className="relative aspect-square overflow-hidden rounded-md bg-muted">
                  <Image
                    src={product.image || "/placeholder.svg?height=200&width=200"}
                    alt={product.name}
                    width={200}
                    height={200}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                  {product.isNew && (
                    <Badge variant="secondary" className="absolute top-2 left-2 text-xs">
                      New
                    </Badge>
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-medium line-clamp-2 group-hover:text-primary">{product.name}</h4>
                  <p className="text-sm font-semibold text-primary">${product.price.toFixed(2)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
