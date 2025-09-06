"use client"
import { Share2, Copy, MessageCircle, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"

interface SocialShareProps {
  title: string
  url?: string
  description?: string
}

export default function SocialShare({ title, url, description }: SocialShareProps) {
  const { toast } = useToast()
  const shareUrl = url || (typeof window !== "undefined" ? window.location.href : "")
  const shareText = `${title} - ${description || "来看看这个不错的产品！"}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      toast({
        title: "Link copied",
        description: "Product link has been copied to clipboard",
      })
    } catch (err) {
      toast({
        title: "Copy failed", description: "Please copy the link manually",
        variant: "destructive",
      })
    }
  }

  const handleWeChatShare = () => {
    // WeChat sharing would typically require WeChat SDK
    toast({
      title: "WeChat Sharing",
      description: "Please use WeChat scan function to share",
    })
  }

  const handleEmailShare = () => {
    const subject = encodeURIComponent(title)
    const body = encodeURIComponent(`${shareText}\n\n${shareUrl}`)
    window.open(`mailto:?subject=${subject}&body=${body}`)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Share2 className="mr-2 h-4 w-4" />
          share
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleCopyLink}>
          <Copy className="mr-2 h-4 w-4" />
          Copy the link
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleWeChatShare}>
          <MessageCircle className="mr-2 h-4 w-4" />
          Share on WeChat
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleEmailShare}>
          <Mail className="mr-2 h-4 w-4" />
          Email Sharing
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
