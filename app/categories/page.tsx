"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, Package, Star, TrendingUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { categories, products } from "@/lib/data"

export default function CategoriesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  // 计算每个类别的产品数量和统计信息
  const categoriesWithStats = useMemo(() => {
    return categories.map((category) => {
      const categoryProducts = products.filter((product) => product.category === category.id)
      const productCount = categoryProducts.length
      const averageRating =
        productCount > 0 ? categoryProducts.reduce((sum, product) => sum + product.rating, 0) / productCount : 0
      const featuredCount = categoryProducts.filter((product) => product.isFeatured).length
      const newCount = categoryProducts.filter((product) => product.isNew).length
      const averagePrice =
        productCount > 0 ? categoryProducts.reduce((sum, product) => sum + product.price, 0) / productCount : 0

      return {
        ...category,
        productCount,
        averageRating,
        featuredCount,
        newCount,
        averagePrice,
        minPrice: productCount > 0 ? Math.min(...categoryProducts.map((p) => p.price)) : 0,
        maxPrice: productCount > 0 ? Math.max(...categoryProducts.map((p) => p.price)) : 0,
      }
    })
  }, [])

  // 筛选类别
  const filteredCategories = useMemo(() => {
    return categoriesWithStats.filter((category) => category.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [categoriesWithStats, searchQuery])

  // 获取类别图标
  const getCategoryIcon = (categoryId: string) => {
    const iconMap: Record<string, string> = {
      clothing: "/placeholder.svg?height=80&width=80&text=👕",
      electronics: "/placeholder.svg?height=80&width=80&text=📱",
      home: "/placeholder.svg?height=80&width=80&text=🏠",
      beauty: "/placeholder.svg?height=80&width=80&text=💄",
      sports: "/placeholder.svg?height=80&width=80&text=⚽",
    }
    return iconMap[categoryId] || "/placeholder.svg?height=80&width=80&text=📦"
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1">
        <div className="container px-4 py-8 md:px-6 md:py-12">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">All categories</h1>
                <p className="text-muted-foreground">Browse our {filteredCategories.length} product categories</p>  </div>
              <div className="relative flex-1 md:w-[300px]">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search Categories..."
                  className="w-full pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCategories.map((category) => (
                <Card key={category.id} className="group hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                        <img
                          src={getCategoryIcon(category.id) || "/placeholder.svg"}
                          alt={category.name}
                          className="w-12 h-12 object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl">{category.name}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1">
                          <Package className="h-4 w-4" />
                          {category.productCount} Product
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{category.averageRating.toFixed(1)}</span>
                        <span className="text-muted-foreground">score</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="font-medium">${Math.round(category.averagePrice)}</span>
                        <span className="text-muted-foreground">Average price</span>
                      </div>
                    </div>

                    {category.productCount > 0 && (
                      <div className="text-sm text-muted-foreground">
                        Price range: ${category.minPrice} - ${category.maxPrice}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1">
                      {category.newCount > 0 && (
                        <Badge variant="outline" className="text-xs">
                          {category.newCount} New
                        </Badge>
                      )}
                      {category.featuredCount > 0 && (
                        <Badge variant="outline" className="text-xs">
                          {category.featuredCount} Featured
                        </Badge>
                      )}
                    </div>

                    <Button asChild className="w-full">
                      <Link href={`/products?category=${category.id}`}>Browse category products</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredCategories.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="text-lg font-medium">No matching category found</p>
                <p className="text-muted-foreground mb-4">Please try different search keywords</p>
                <Button onClick={() => setSearchQuery("")}>Clear search</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
