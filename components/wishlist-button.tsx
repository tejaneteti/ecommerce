"use client"

import type React from "react"

import { useState } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import type { Product } from "@/lib/types"

interface WishlistButtonProps {
  product: Product
  variant?: "default" | "icon"
  size?: "sm" | "default" | "lg"
}

export default function WishlistButton({ product, variant = "default", size = "default" }: WishlistButtonProps) {
  const [isInWishlist, setIsInWishlist] = useState(false)
  const { toast } = useToast()

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    setIsInWishlist(!isInWishlist)

    toast({
      title: isInWishlist ? "Removed fromAdded to favoritestes" : "Added to favorites",
      description: `${product.name} ${isInWishlist ? "Removed from favorites" : "Added to favorites"}`,
    })
  }

  if (variant === "icon") {
    return (
      <Button
        variant="ghost"
        size="icon"
        onClick={handleToggleWishlist}
        className={`${isInWishlist ? "text-red-500 hover:text-red-600" : "text-muted-foreground hover:text-red-500"}`}
      >
        <Heart className={`h-4 w-4 ${isInWishlist ? "fill-current" : ""}`} />
      </Button>
    )
  }

  return (
    <Button
      variant={isInWishlist ? "default" : "outline"}
      size={size}
      onClick={handleToggleWishlist}
      className={isInWishlist ? "bg-red-500 hover:bg-red-600" : ""}
    >
      <Heart className={`mr-2 h-4 w-4 ${isInWishlist ? "fill-current" : ""}`} />
      {isInWishlist ? "Already collected" : "collect"}
    </Button>
  )
}
