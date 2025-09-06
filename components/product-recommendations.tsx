"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ProductCard from "@/components/product-card"
import { products } from "@/lib/data"
import type { Product } from "@/lib/types"

interface ProductRecommendationsProps {
  currentProduct: Product
  type?: "similar" | "related" | "popular"
}

export default function ProductRecommendations({ currentProduct, type = "similar" }: ProductRecommendationsProps) {
  const getRecommendations = () => {
    switch (type) {
      case "similar":
        // Find products in the same category
        return products.filter((p) => p.id !== currentProduct.id && p.category === currentProduct.category).slice(0, 4)

      case "related":
        // Find products with similar tags or brand
        return products
          .filter(
            (p) =>
              p.id !== currentProduct.id &&
              (p.brand === currentProduct.brand || p.tags.some((tag) => currentProduct.tags.includes(tag))),
          )
          .slice(0, 4)

      case "popular":
        // Find highly rated products
        return products
          .filter((p) => p.id !== currentProduct.id && p.rating >= 4.5)
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 4)

      default:
        return []
    }
  }

  const recommendations = getRecommendations()

  if (recommendations.length === 0) {
    return null
  }

  const getTitle = () => {
    switch (type) {
      case "similar":
        return "Similar Products"
      case "related":
        return "Related recommendations"
      case "popular":
        return "Hot Recommendations"
      default:
        return "Recommended Products"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{getTitle()}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recommendations.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link href={`/products?category=${currentProduct.category}`} className="text-sm text-primary hover:underline">
            See more{currentProduct.categoryName}product →
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
