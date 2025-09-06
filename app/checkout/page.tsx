"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check, CreditCard } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useToast } from "@/hooks/use-toast"
import { useCart } from "@/lib/cart-context"

export default function CheckoutPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { cart, clearCart } = useCart()
  const [step, setStep] = useState(1)

  // 表单状态
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "India",
    paymentMethod: "creditCard",
    cardNumber: "",
    cardName: "",
    cardExpiry: "",
    cardCvc: "",
  })

  // 计算订单总额
  const subtotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity
  }, 0)
  const shipping = subtotal > 200 ? 0 : 10
  const total = subtotal + shipping

  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // 处理配送信息提交
  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(2)
  }

  // 处理支付信息提交
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(3)
  }

  // 处理订单确认
  const handleConfirmOrder = () => {
    // 这里可以添加订单提交逻辑
    toast({
      title: "Order submitted",
      description: "Thank you for your purchase! Your order has been submitted successfully.",
    })

    // 清空购物车并跳转到确认页面
    clearCart()
    router.push("/checkout/success")
  }

  // 如果购物车为空
  if (cart.length === 0) {
    return (
      <div className="container px-4 py-12 md:px-6 md:py-24 flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Your shopping cart is empty</h1>
        <p className="text-muted-foreground mt-2">Checkout cannot be carried out</p>
        <Button className="mt-4" asChild>
          <Link href="/products">Browse the product</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <h1 className="text-3xl font-bold mb-8">结账</h1>

      {/* 结账步骤 */}
      <div className="mb-8">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className={`flex flex-col items-center ${step >= 1 ? "text-primary" : "text-muted-foreground"}`}>
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${step >= 1 ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground"}`}
            >
              {step > 1 ? <Check className="h-5 w-5" /> : 1}
            </div>
            <span className="mt-2 text-sm font-medium">Shipping</span>
          </div>
          <div className={`w-20 border-t ${step >= 2 ? "border-primary" : "border-muted-foreground"}`} />
          <div className={`flex flex-col items-center ${step >= 2 ? "text-primary" : "text-muted-foreground"}`}>
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${step >= 2 ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground"}`}
            >
              {step > 2 ? <Check className="h-5 w-5" /> : 2}
            </div>
            <span className="mt-2 text-sm font-medium">Pay</span>
          </div>
          <div className={`w-20 border-t ${step >= 3 ? "border-primary" : "border-muted-foreground"}`} />
          <div className={`flex flex-col items-center ${step >= 3 ? "text-primary" : "text-muted-foreground"}`}>
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${step >= 3 ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground"}`}
            >
              3
            </div>
            <span className="mt-2 text-sm font-medium">confirm</span>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* 结账表单 */}
        <div className="lg:col-span-2">
          <div className="rounded-lg border shadow-sm">
            {/* 步骤 1: 配送信息 */}
            {step === 1 && (
              <form onSubmit={handleShippingSubmit}>
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Delivery information</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="firstName">name</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="lastName">Last name</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">e-mail</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone">telephone number</Label>
                      <Input id="phone" name="phone" value={formData.phone} onChange={handleInputChange} required />
                    </div>
                    <div className="grid gap-2 sm:col-span-2">
                      <Label htmlFor="address">address</Label>
                      <Input
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" name="city" value={formData.city} onChange={handleInputChange} required />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="postalCode">postal code</Label>
                      <Input
                        id="postalCode"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="country">nation</Label>
                      <Input
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t p-6">
                  <Button variant="outline" asChild>
                    <Link href="/cart">Return to the cart</Link>
                  </Button>
                  <Button type="submit">Continue to payment</Button>
                </div>
              </form>
            )}

            {/* 步骤 2: 支付信息 */}
            {step === 2 && (
              <form onSubmit={handlePaymentSubmit}>
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Payment method</h2>
                  <RadioGroup
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, paymentMethod: value }))}
                    className="grid gap-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="creditCard" id="creditCard" />
                      <Label htmlFor="creditCard" className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        credit card
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="alipay" id="alipay" />
                      <Label htmlFor="alipay">Alipay</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="wechatPay" id="wechatPay" />
                      <Label htmlFor="wechatPay">WeChat Payment</Label>
                    </div>
                  </RadioGroup>

                  {formData.paymentMethod === "creditCard" && (
                    <div className="mt-6 grid gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="cardName">Cardholder name</Label>
                        <Input
                          id="cardName"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="cardNumber">card number</Label>
                        <Input
                          id="cardNumber"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="cardExpiry">Validity period</Label>
                          <Input
                            id="cardExpiry"
                            name="cardExpiry"
                            placeholder="MM/YY"
                            value={formData.cardExpiry}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="cardCvc">CVC</Label>
                          <Input
                            id="cardCvc"
                            name="cardCvc"
                            value={formData.cardCvc}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between border-t p-6">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Return to delivery information
                  </Button>
                  <Button type="submit">Continue to confirm</Button>
                </div>
              </form>
            )}

            {/* 步骤 3: 订单确认 */}
            {step === 3 && (
              <div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Confirm the order</h2>

                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="shipping">
                      <AccordionTrigger>Delivery information</AccordionTrigger>
                      <AccordionContent>
                        <div className="grid gap-2 text-sm">
                          <div className="grid grid-cols-2">
                            <span className="font-medium">Name:</span>
                            <span>
                              {formData.firstName} {formData.lastName}
                            </span>
                          </div>
                          <div className="grid grid-cols-2">
                            <span className="font-medium">e-mail:</span>
                            <span>{formData.email}</span>
                          </div>
                          <div className="grid grid-cols-2">
                            <span className="font-medium">Telephone:</span>
                            <span>{formData.phone}</span>
                          </div>
                          <div className="grid grid-cols-2">
                            <span className="font-medium">address:</span>
                            <span>
                              {formData.address}, {formData.city}, {formData.postalCode}, {formData.country}
                            </span>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="payment">
                      <AccordionTrigger>Payment method</AccordionTrigger>
                      <AccordionContent>
                        <div className="grid gap-2 text-sm">
                          <div className="grid grid-cols-2">
                            <span className="font-medium">Payment method:</span>
                            <span>
                              {formData.paymentMethod === "creditCard" && "信用卡"}
                              {formData.paymentMethod === "alipay" && "支付宝"}
                              {formData.paymentMethod === "wechatPay" && "微信支付"}
                            </span>
                          </div>
                          {formData.paymentMethod === "creditCard" && (
                            <>
                              <div className="grid grid-cols-2">
                                <span className="font-medium">cardholder:</span>
                                <span>{formData.cardName}</span>
                              </div>
                              <div className="grid grid-cols-2">
                                <span className="font-medium">card number:</span>
                                <span>**** **** **** {formData.cardNumber.slice(-4)}</span>
                              </div>
                            </>
                          )}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="items">
                      <AccordionTrigger>Order Products</AccordionTrigger>
                      <AccordionContent>
                        <div className="grid gap-4">
                          {cart.map((item) => (
                            <div key={item.id} className="flex justify-between">
                              <div>
                                <span className="font-medium">{item.name}</span>
                                <span className="text-muted-foreground"> x {item.quantity}</span>
                              </div>
                              <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
                <div className="flex items-center justify-between border-t p-6">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    Return payment information
                  </Button>
                  <Button onClick={handleConfirmOrder}>Submit an order</Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 订单摘要 */}
        <div>
          <div className="rounded-lg border shadow-sm">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">Order summary</h2>
              <div className="grid gap-4">
                <div className="flex items-center justify-between">
                  <span>merchandise ({cart.length})</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>freight</span>
                  <span>{shipping === 0 ? "free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between font-semibold">
                  <span>total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
