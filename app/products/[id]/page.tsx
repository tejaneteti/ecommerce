"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Eye,
  Download,
  Play,
  MessageCircle,
  ThumbsUp,
  ChevronDown,
  ChevronUp,
  FileText,
  ExternalLink,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { useCart } from "@/lib/cart-context"
import { products, brands } from "@/lib/data"
import WishlistButton from "@/components/wishlist-button"
import SocialShare from "@/components/social-share"
import RecentlyViewed from "@/components/recently-viewed"
import ProductRecommendations from "@/components/product-recommendations"

export default function ProductPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { toast } = useToast()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [newReview, setNewReview] = useState("")
  const [newRating, setNewRating] = useState(5)
  const [showAllReviews, setShowAllReviews] = useState(false)
  const [viewCount, setViewCount] = useState(1234)

  const mockReviews = [
    {
      id: "1",
      user: { name: "Zhang San", avatar: "/placeholder.svg?height=40&width=40&text=张" },
      rating: 5,
      Comment: "Very good product, great quality, recommended to buy!", date: "2024-01-15",
      helpful: 12,
      images: ["/placeholder.svg?height=100&width=100&text=评价图1"],
    },
    {
      id: "2",
      user: { name: "Li Si", avatar: "/placeholder.svg?height=40&width=40&text=李" },
      rating: 4,
      Comment: "The overall good, the cost-effectiveness is very good, but the packaging can be better.", date: "2024-01-10",
      helpful: 8,
      images: [],
    },
    {
      id: "3",
      user: { name: "Wang Wu", avatar: "/placeholder.svg?height=40&width=40&text=王" },
      rating: 5,
      comment: "Exceed expectations!I've used it for a week and am very satisfied.The customer service attitude is also very good.",
      date: "2024-01-08",
      helpful: 15,
      images: [
        "/placeholder.svg?height=100&width=100&text=评价图2",
        "/placeholder.svg?height=100&width=100&text=评价图3",
      ],
    },
  ]

  const mockAttachments = [
    { id: "1", name: "Product User Manual.pdf", type: "manual", size: "2.3 MB", url: "#" },
    { id: "2", name: "Installation Guide.pdf", type: "guide", size: "1.8 MB", url: "#" },
    { id: "3", name: "Warranty card.pdf", type: "warranty", size: "0.5 MB", url: "#" },
  ]

  const mockTutorials = [
    {
      id: "1",
      title: "Unboxing and first use",
      duration: "5:32",
      thumbnail: "/placeholder.svg?height=120&width=200&text=教程1",
      url: "#",
    },
    {
      id: "2",
      title: "Detailed explanation of advanced features",
      duration: "8:45",
      thumbnail: "/placeholder.svg?height=120&width=200&text=教程2",
      url: "#",
    },
    {
      id: "3",
      title: "FAQ",
      duration: "3:21",
      thumbnail: "/placeholder.svg?height=120&width=200&text=教程3",
      url: "#",
    },
  ]

  // 查找产品
  const product = products.find((p) => p.id === params.id)

  const [averageRating, setAverageRating] = useState(0)
  const [ratingDistribution, setRatingDistribution] = useState([0, 0, 0, 0, 0])

  useEffect(() => {
    if (product) {
      const recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed") || "[]")
      const updatedRecent = [product, ...recentlyViewed.filter((p: any) => p.id !== product.id)].slice(0, 10)
      localStorage.setItem("recentlyViewed", JSON.stringify(updatedRecent))

      // Increment view count (in real app, this would be an API call)
      setViewCount((prev) => prev + 1)
    }

    const calculateRatingDistribution = () => {
      const distribution = [0, 0, 0, 0, 0]
      mockReviews.forEach((review) => {
        distribution[review.rating - 1]++
      })
      return distribution.reverse()
    }

    setAverageRating(mockReviews.reduce((sum, review) => sum + review.rating, 0) / mockReviews.length)
    setRatingDistribution(calculateRatingDistribution())
  }, [product])

  const getBrandName = (brandId: string) => {
    return brands.find((brand) => brand.id === brandId)?.name || brandId
  }

  const renderStars = (rating: number, interactive = false, onRate?: (rating: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
          } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
        onClick={() => interactive && onRate && onRate(i + 1)}
      />
    ))
  }

  // 增加数量
  const incrementQuantity = () => {
    setQuantity((prev) => prev + 1)
  }

  // 减少数量
  const decrementQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
  }

  // 添加到购物车
  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity,
    })

    toast({
      title: "Added to cart",
      description: `${product?.name} x ${quantity} Added to your cart`,
    })
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
    toast({
      title: isLiked ? "Canceled" : "Added to Favorites",
      description: isLiked ? "Product has beProducts have been added to favoritesd from favorites" : "Products have been added to favorites",
    })
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast({
      title: "Link copied",
      description: "Product link has been copied to clipboard",
    })
  }

  const handleSubmitReview = () => {
    if (newReview.trim()) {
      toast({
        title: "Evaluation submitted",
        description: "Thank you for your comment!",
      })
      setNewReview("")
      setNewRating(5)
    }
  }

  if (!product) {
    return (
      <div className="container px-4 py-12 md:px-6 md:py-24 flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="text-muted-foreground mt-2">The product you requested cannot be found</p>
        <Button className="mt-4" onClick={() => router.push("/products")}>
          Return to product list
        </Button>
      </div>
    )
  }

  // Mock additional images
  const productImages = [
    product.image,
    "/placeholder.svg?height=600&width=600&text=图片2",
    "/placeholder.svg?height=600&width=600&text=图片3",
    "/placeholder.svg?height=600&width=600&text=图片4",
  ]

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* 产品图片区域 */}
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-lg bg-muted">
            <Image
              src={productImages[selectedImageIndex] || "/placeholder.svg?height=600&width=600"}
              alt={product.name}
              width={600}
              height={600}
              className="aspect-square object-cover w-full"
            />
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <WishlistButton product={product} />
              <SocialShare title={product.name} description={product.description} />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {productImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`relative overflow-hidden rounded-md bg-muted border-2 ${selectedImageIndex === index ? "border-primary" : "border-transparent"
                  }`}
              >
                <Image
                  src={image || "/placeholder.svg?height=150&width=150"}
                  alt={`${product.name} picture ${index + 1}`}
                  width={150}
                  height={150}
                  className="aspect-square object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* 产品信息区域 */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-3xl font-bold">{product.name}</h1>
              {product.isNew && <Badge variant="secondary">New</Badge>}
              {product.isFeatured && <Badge variant="default">Featured</Badge>}
            </div>
            <p className="text-muted-foreground mb-2">brand: {getBrandName(product.brand)}</p>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {renderStars(product.rating)}
                <span className="text-sm text-muted-foreground ml-1">({product.rating})</span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Eye className="h-4 w-4" />
                <span>{viewCount.toLocaleString()} Viewed this time</span>
              </div>
              <Separator orientation="vertical" className="h-4" />
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MessageCircle className="h-4 w-4" />
                <span>{mockReviews.length} Reviews</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>
          </div>

          <div className="prose max-w-none">
            <p>{product.description}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>

          {/* 数量选择器 */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">quantity:</span>
            <div className="flex items-center">
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-r-none bg-transparent"
                onClick={decrementQuantity}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <div className="flex h-10 w-16 items-center justify-center border-y border-input bg-background text-sm font-medium">
                {quantity}
              </div>
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-l-none bg-transparent"
                onClick={incrementQuantity}
                disabled={quantity >= product.stock}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <span className="text-sm text-muted-foreground">in stock: {product.stock} Parts</span>
          </div>

          {/* 操作按钮 */}
          <div className="space-y-4">
            <div className="flex gap-4">
              <Button className="flex-1" size="lg" onClick={handleAddToCart} disabled={product.stock <= 0}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                {product.stock <= 0 ? "out of stock" : "Add to Cart"}
              </Button>
              <Button variant="outline" size="lg">
                Buy it now
              </Button>
            </div>

            <div className="flex gap-2">
              <WishlistButton product={product} />
              <SocialShare title={product.name} description={product.description} />
            </div>
          </div>

          {product.stock > 0 && product.stock <= 10 && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
              <p className="text-sm text-orange-800">⚠️ Inventory is tight, only {product.stock}Please place an order as soon as possible!</p>
            </div>
          )}
        </div>
      </div>

      {/* 详细信息标签页 */}
      <div className="mt-12">
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="details">Product details</TabsTrigger>
            <TabsTrigger value="reviews">User reviews</TabsTrigger>
            <TabsTrigger value="attachments">Product information</TabsTrigger>
            <TabsTrigger value="tutorials">User tutorial</TabsTrigger>
            <TabsTrigger value="qa">FAQ</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Specifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-medium">brand</span>
                      <span>{getBrandName(product.brand)}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-medium">category</span>
                      <span>{product.categoryName}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-medium">Inventory status</span>
                      <span className={product.stock > 0 ? "text-green-600" : "text-red-600"}>
                        {product.stock > 0 ? "In stock" : "out of stock"}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-medium">Shipping</span>
                      <span>National delivery</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-medium">Warranty period</span>
                      <span>1年</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-medium">Return and exchange</span>
                      <span>7-day no-reason return</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-medium">Customer service hotline</span>
                      <span>400-123-4567</span>
                    </div>
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-medium">Product weight</span>
                      <span>0.5kg</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              {/* 评分概览 */}
              <Card>
                <CardHeader>
                  <CardTitle>User reviews</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-2">{averageRating.toFixed(1)}</div>
                      <div className="flex items-center justify-center gap-1 mb-2">{renderStars(averageRating)}</div>
                      <p className="text-sm text-muted-foreground">基于 {mockReviews.length} 条评价</p>
                    </div>
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((stars, index) => (
                        <div key={stars} className="flex items-center gap-2">
                          <span className="text-sm w-8">{stars}星</span>
                          <Progress
                            value={(ratingDistribution[index] / mockReviews.length) * 100}
                            className="flex-1 h-2"
                          />
                          <span className="text-sm text-muted-foreground w-8">{ratingDistribution[index]}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 写评价 */}
              <Card>
                <CardHeader>
                  <CardTitle>Write a review</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">score</label>
                    <div className="flex items-center gap-1">{renderStars(newRating, true, setNewRating)}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Evaluation content</label>
                    <Textarea
                      placeholder="Share your experience..."
                      value={newReview}
                      onChange={(e) => setNewReview(e.target.value)}
                      rows={4}
                    />
                  </div>
                  <Button onClick={handleSubmitReview}>Submit a review</Button>
                </CardContent>
              </Card>

              {/* 评价列表 */}
              <div className="space-y-4">
                {mockReviews.slice(0, showAllReviews ? mockReviews.length : 3).map((review) => (
                  <Card key={review.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Avatar>
                          <AvatarImage src={review.user.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{review.user.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium">{review.user.name}</span>
                            <div className="flex items-center gap-1">{renderStars(review.rating)}</div>
                            <span className="text-sm text-muted-foreground">{review.date}</span>
                          </div>
                          <p className="text-sm mb-3">{review.comment}</p>
                          {review.images.length > 0 && (
                            <div className="flex gap-2 mb-3">
                              {review.images.map((image, index) => (
                                <Image
                                  key={index}
                                  src={image || "/placeholder.svg"}
                                  alt={`Evaluation pictures ${index + 1}`}
                                  width={80}
                                  height={80}
                                  className="rounded-md object-cover"
                                />
                              ))}
                            </div>
                          )}
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <button className="flex items-center gap-1 hover:text-primary">
                              <ThumbsUp className="h-3 w-3" />
                              it works ({review.helpful})
                            </button>
                            <button className="hover:text-primary">reply</button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {mockReviews.length > 3 && (
                  <div className="text-center">
                    <Button variant="outline" onClick={() => setShowAllReviews(!showAllReviews)}>
                      {showAllReviews ? (
                        <>
                          <ChevronUp className="mr-2 h-4 w-4" />
                          Close the review
                        </>
                      ) : (
                        <>
                          <ChevronDown className="mr-2 h-4 w-4" />
                          See more reviews
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="attachments" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Download product information</CardTitle>
                <CardDescription>Download product-related instructions, installation guide and other information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAttachments.map((attachment) => (
                    <div key={attachment.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-8 w-8 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{attachment.name}</p>
                          <p className="text-sm text-muted-foreground">{attachment.size}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tutorials" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Usage tutorial</CardTitle>
                <CardDescription>Watch video tutorials to quickly master the use of products</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockTutorials.map((tutorial) => (
                    <div key={tutorial.id} className="border rounded-lg overflow-hidden">
                      <div className="relative">
                        <Image
                          src={tutorial.thumbnail || "/placeholder.svg"}
                          alt={tutorial.title}
                          width={200}
                          height={120}
                          className="w-full h-32 object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <Button size="icon" variant="secondary" className="rounded-full">
                            <Play className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                          {tutorial.duration}
                        </div>
                      </div>
                      <div className="p-3">
                        <h4 className="font-medium text-sm">{tutorial.title}</h4>
                        <Button variant="ghost" size="sm" className="mt-2 p-0 h-auto">
                          <ExternalLink className="mr-1 h-3 w-3" />
                          Watch the video
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="qa" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>常见问题</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h4 className="font-medium mb-2">Q: Does this product support nationwide delivery?</h4>
                    <p className="text-sm text-muted-foreground">A: Yes, we support nationwide delivery, generally within 3-7 working days.</p>
                  </div>
                  <div className="border-b pb-4">
                    <h4 className="font-medium mb-2">Q: How to apply for after-sales service?</h4>
                    <p className="text-sm text-muted-foreground">
                      A: You can apply for after-sales service through the customer service hotline 400-123-4567 or online customer service.
                    </p>
                  </div>
                  <div className="border-b pb-4">
                    <h4 className="font-medium mb-2">Q: What payment methods are supported?</h4>
                    <p className="text-sm text-muted-foreground">A: Supports various payment methods such as WeChat payment, Alipay, and bank cards.</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Q: Can I issue an invoice?</h4>
                    <p className="text-sm text-muted-foreground">
                      A: Electronic invoices and paper invoices can be issued. Please note the invoice information when placing an order.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* 社交功能和推荐产品 */}
      <div className="mt-12 space-y-8">
        <ProductRecommendations currentProduct={product} type="similar" />
        <RecentlyViewed currentProductId={product.id} />
        <ProductRecommendations currentProduct={product} type="popular" />
      </div>
    </div>
  )
}
