"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Search, ShoppingCart, User, X, LogIn, UserPlus, Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCart } from "@/lib/cart-context"

export default function Header() {
  const { cart } = useCart()
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  // TODO: Replace with actual auth state
  const isAuthenticated = false
  const user = null

  // 计算购物车中的商品总数
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container flex h-16 items-center">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open the menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <nav className="grid gap-6 text-lg font-medium">
              <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
                <ShoppingCart className="h-5 w-5" />
                <span>E-Mall</span>
              </Link>
              <Link href="/" className="hover:text-primary">
                front page
              </Link>
              <Link href="/products" className="hover:text-primary">
                All Products
              </Link>
              <Link href="/categories" className="hover:text-primary">
                Classification
              </Link>
              <Link href="/brands" className="hover:text-primary">
                brand
              </Link>
              <Link href="/about" className="hover:text-primary">
                about Us
              </Link>
              <Link href="/contact" className="hover:text-primary">
                Contact Us
              </Link>
              {!isAuthenticated && (
                <>
                  <Link href="/auth/login" className="hover:text-primary">
                    Log in
                  </Link>
                  <Link href="/auth/register" className="hover:text-primary">
                    register
                  </Link>
                </>
              )}
            </nav>
          </SheetContent>
        </Sheet>

        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/" className="hidden md:flex items-center gap-2 text-lg font-semibold">
            <ShoppingCart className="h-5 w-5" />
            <span>E-Mall</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/" className="font-medium transition-colors hover:text-primary">
              front page
            </Link>
            <Link href="/products" className="font-medium transition-colors hover:text-primary">
              All Products
            </Link>
            <Link href="/categories" className="font-medium transition-colors hover:text-primary">
              Classification
            </Link>
            <Link href="/brands" className="font-medium transition-colors hover:text-primary">
              brand
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {isSearchOpen ? (
            <div className="relative flex items-center md:w-80">
              <Input type="search" placeholder="Search for products..." className="w-full" autoFocus />
              <Button variant="ghost" size="icon" className="absolute right-0" onClick={() => setIsSearchOpen(false)}>
                <X className="h-4 w-4" />
                <span className="sr-only">Close search</span>
              </Button>
            </div>
          ) : (
            <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(true)}>
              <Search className="h-5 w-5" />
              <span className="sr-only">search</span>
            </Button>
          )}

          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                  <span className="sr-only">User menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/account">My Account</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/orders">My order</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/wishlist">Favorites</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/auth/login" className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  Log in
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/auth/register" className="flex items-center gap-2">
                  <UserPlus className="h-4 w-4" />
                  register
                </Link>
              </Button>
            </div>
          )}

          <Button variant="ghost" size="icon" asChild>
            <Link href="/wishlist">
              <Heart className="h-5 w-5" />
              <span className="sr-only">Favorites</span>
            </Link>
          </Button>

          <Button variant="ghost" size="icon" className="relative" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Shopping cart</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
