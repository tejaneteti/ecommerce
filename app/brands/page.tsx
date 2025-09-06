"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, Package, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { brands, products } from "@/lib/data"

export default function BrandsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  // 计算每个品牌的产品数量和平均评分
  const brandsWithStats = useMemo(() => {
    return brands.map((brand) => {
      const brandProducts = products.filter((product) => product.brand === brand.id)
      const productCount = brandProducts.length
      const averageRating =
        productCount > 0 ? brandProducts.reduce((sum, product) => sum + product.rating, 0) / productCount : 0
      const featuredCount = brandProducts.filter((product) => product.isFeatured).length
      const newCount = brandProducts.filter((product) => product.isNew).length

      return {
        ...brand,
        productCount,
        averageRating,
        featuredCount,
        newCount,
        minPrice: productCount > 0 ? Math.min(...brandProducts.map((p) => p.price)) : 0,
        maxPrice: productCount > 0 ? Math.max(...brandProducts.map((p) => p.price)) : 0,
      }
    })
  }, [])

  // 筛选品牌
  const filteredBrands = useMemo(() => {
    return brandsWithStats.filter((brand) => brand.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [brandsWithStats, searchQuery])

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1">
        <div className="container px-4 py-8 md:px-6 md:py-12">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">All brands</h1>
                <p className="text-muted-foreground">Browse our partner {filteredBrands.length} brands</p>  </div>
              <div className="relative flex-1 md:w-[300px]">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search for Brands..." className="w-full pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredBrands.map((brand) => (
                <Card key={brand.id} className="group hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{brand.name}</CardTitle>
                      {brand.featuredCount > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          Selected Brands
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      {brand.productCount} Product
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{brand.averageRating.toFixed(1)}</span>
                        <span className="text-muted-foreground">Average rating</span>
                      </div>
                    </div>

                    {brand.productCount > 0 && (
                      <div className="text-sm text-muted-foreground">
                        Price range: ${brand.minPrice} - ${brand.maxPrice}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1">
                      {brand.newCount > 0 && (
                        <Badge variant="outline" className="text-xs">
                          {brand.newCount} New
                        </Badge>
                      )}
                      {brand.featuredCount > 0 && (
                        <Badge variant="outline" className="text-xs">
                          {brand.featuredCount} 精选
                        </Badge>
                      )}
                    </div>

                    <Button asChild className="w-full">
                      <Link href={`/products?brand=${brand.id}`}>View all products</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredBrands.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="text-lg font-medium">No matching brand found</p>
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
