"use client"

import { useState, useMemo } from "react"
import { Search, SlidersHorizontal, Star, Grid3X3, List } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import ProductCard from "@/components/product-card"
import { products, categories, brands } from "@/lib/data"

type SortOption = "default" | "price-low" | "price-high" | "rating" | "newest"
type ViewMode = "grid" | "list"

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState<SortOption>("default")
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const [showOnlyInStock, setShowOnlyInStock] = useState(false)
  const [showOnlyNew, setShowOnlyNew] = useState(false)
  const [showOnlyFeatured, setShowOnlyFeatured] = useState(false)

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      // 搜索筛选
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      // 类别筛选
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category)

      // 品牌筛选
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand)

      // 价格筛选
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]

      // 评分筛选
      const matchesRating = product.rating >= minRating

      // 库存筛选
      const matchesStock = !showOnlyInStock || product.stock > 0

      // 新品筛选
      const matchesNew = !showOnlyNew || product.isNew

      // 精选筛选
      const matchesFeatured = !showOnlyFeatured || product.isFeatured

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        matchesRating &&
        matchesStock &&
        matchesNew &&
        matchesFeatured
      )
    })

    // 排序
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      default:
        // 默认排序：精选 > 新品 > 评分
        filtered.sort((a, b) => {
          if (a.isFeatured !== b.isFeatured) return b.isFeatured ? 1 : -1
          if (a.isNew !== b.isNew) return b.isNew ? 1 : -1
          return b.rating - a.rating
        })
    }

    return filtered
  }, [
    searchQuery,
    selectedCategories,
    selectedBrands,
    priceRange,
    minRating,
    sortBy,
    showOnlyInStock,
    showOnlyNew,
    showOnlyFeatured,
  ])

  // 处理类别选择
  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  // 处理品牌选择
  const handleBrandChange = (brand: string) => {
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]))
  }

  // 重置所有筛选
  const resetFilters = () => {
    setSearchQuery("")
    setSelectedCategories([])
    setSelectedBrands([])
    setPriceRange([0, 1000])
    setMinRating(0)
    setShowOnlyInStock(false)
    setShowOnlyNew(false)
    setShowOnlyFeatured(false)
  }

  // 获取品牌名称
  const getBrandName = (brandId: string) => {
    return brands.find((brand) => brand.id === brandId)?.name || brandId
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1">
        <div className="container px-4 py-8 md:px-6 md:py-12">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
                <p className="text-muted-foreground">common {filteredAndSortedProducts.length} Product</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative flex-1 md:w-[300px]">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search for products, brands or tags..."
                    className="w-full pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Sort" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default sort</SelectItem>
                    <SelectItem value="price-low">Price from low to high</SelectItem>
                    <SelectItem value="price-high">Price from high to low</SelectItem>
                    <SelectItem value="rating">The highest rating</SelectItem>
                    <SelectItem value="newest">Latest on</SelectItem>
                  </SelectContent>
                </Select>
                <ToggleGroup
                  type="single"
                  value={viewMode}
                  onValueChange={(value: ViewMode) => value && setViewMode(value)}
                >
                  <ToggleGroupItem value="grid" aria-label="grid view">
                    <Grid3X3 className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="list" aria-label="list view">
                    <List className="h-4 w-4" />
                  </ToggleGroupItem>
                </ToggleGroup>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="shrink-0 bg-transparent">
                      <SlidersHorizontal className="h-4 w-4" />
                      <span className="sr-only">筛选</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-[300px] sm:w-[400px] overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle>Filter Products</SheetTitle>
                      <SheetDescription>Filter products based on multiple conditions</SheetDescription>
                    </SheetHeader>
                    <div className="grid gap-6 py-6">
                      <div className="space-y-4">
                        <h3 className="text-sm font-medium tracking-wide text-foreground">Quick filter</h3>
                        <div className="grid gap-2">
                          <div className="flex items-center gap-2">
                            <Checkbox id="in-stock" checked={showOnlyInStock} onCheckedChange={setShowOnlyInStock} />
                            <label htmlFor="in-stock" className="text-sm font-medium leading-none">
                              Only in stock
                            </label>
                          </div>
                          <div className="flex items-center gap-2">
                            <Checkbox id="new-products" checked={showOnlyNew} onCheckedChange={setShowOnlyNew} />
                            <label htmlFor="new-products" className="text-sm font-medium leading-none">
                              New products are on the shelves
                            </label>
                          </div>
                          <div className="flex items-center gap-2">
                            <Checkbox id="featured" checked={showOnlyFeatured} onCheckedChange={setShowOnlyFeatured} />
                            <label htmlFor="featured" className="text-sm font-medium leading-none">
                              Featured Recommendations
                            </label>
                          </div>
                        </div>
                      </div>

                      <Separator />

                      {/* 类别筛选 */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-medium tracking-wide text-foreground">category</h3>
                        <div className="grid gap-2">
                          {categories.map((category) => (
                            <div key={category.id} className="flex items-center gap-2">
                              <Checkbox
                                id={`category-${category.id}`}
                                checked={selectedCategories.includes(category.id)}
                                onCheckedChange={() => handleCategoryChange(category.id)}
                              />
                              <label
                                htmlFor={`category-${category.id}`}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              >
                                {category.name}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <h3 className="text-sm font-medium tracking-wide text-foreground">brand</h3>
                        <div className="grid gap-2 max-h-40 overflow-y-auto">
                          {brands.map((brand) => (
                            <div key={brand.id} className="flex items-center gap-2">
                              <Checkbox
                                id={`brand-${brand.id}`}
                                checked={selectedBrands.includes(brand.id)}
                                onCheckedChange={() => handleBrandChange(brand.id)}
                              />
                              <label
                                htmlFor={`brand-${brand.id}`}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              >
                                {brand.name}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      {/* 价格筛选 */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium tracking-wide text-foreground">Price range</h3>
                          <p className="text-sm text-muted-foreground">
                            ${priceRange[0]} - ${priceRange[1]}
                          </p>
                        </div>
                        <Slider
                          defaultValue={[0, 1000]}
                          max={1000}
                          step={10}
                          value={priceRange}
                          onValueChange={setPriceRange}
                        />
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium tracking-wide text-foreground">Minimum rating</h3>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm text-muted-foreground">{minRating.toFixed(1)}</span>
                          </div>
                        </div>
                        <Slider
                          defaultValue={[0]}
                          max={5}
                          step={0.5}
                          value={[minRating]}
                          onValueChange={(value) => setMinRating(value[0])}
                        />
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <Button variant="outline" onClick={resetFilters}>
                        Reset filter
                      </Button>
                      <Button>Apply Filter</Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            {(selectedCategories.length > 0 ||
              selectedBrands.length > 0 ||
              showOnlyInStock ||
              showOnlyNew ||
              showOnlyFeatured) && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-muted-foreground">Active filtering:</span>
                  {selectedCategories.map((categoryId) => {
                    const category = categories.find((c) => c.id === categoryId)
                    return (
                      <Badge
                        key={categoryId}
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => handleCategoryChange(categoryId)}
                      >
                        {category?.name} ×
                      </Badge>
                    )
                  })}
                  {selectedBrands.map((brandId) => (
                    <Badge
                      key={brandId}
                      variant="secondary"
                      className="cursor-pointer"
                      onClick={() => handleBrandChange(brandId)}
                    >
                      {getBrandName(brandId)} ×
                    </Badge>
                  ))}
                  {showOnlyInStock && (
                    <Badge variant="secondary" className="cursor-pointer" onClick={() => setShowOnlyInStock(false)}>
                      In stock ×
                    </Badge>
                  )}
                  {showOnlyNew && (
                    <Badge variant="secondary" className="cursor-pointer" onClick={() => setShowOnlyNew(false)}>
                      New ×
                    </Badge>
                  )}
                  {showOnlyFeatured && (
                    <Badge variant="secondary" className="cursor-pointer" onClick={() => setShowOnlyFeatured(false)}>
                      Featured ×
                    </Badge>
                  )}
                  <Button variant="ghost" size="sm" onClick={resetFilters}>
                    Clear all
                  </Button>
                </div>
              )}

            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-8"
                  : "grid grid-cols-1 gap-4"
              }
            >
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>
            {filteredAndSortedProducts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="text-lg font-medium">No matching product found</p>
                <p className="text-muted-foreground mb-4">Please try different search criteria or filter options</p>
                <Button onClick={resetFilters}>Reset all filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
