"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, BookOpen, Calendar, User, Phone, Mail } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"

// Hardcoded data
const books = [
  {
    id: 1,
    title: "Lập trình JavaScript hiện đại",
    author: "Nguyễn Văn A",
    category: "Công nghệ",
    isbn: "978-0123456789",
    available: true,
    totalCopies: 5,
    availableCopies: 3,
    image: "/placeholder.svg?height=200&width=150&text=JS+Book"
  },
  {
    id: 2,
    title: "Thiết kế hệ thống phần mềm",
    author: "Trần Thị B",
    category: "Công nghệ",
    isbn: "978-0987654321",
    available: true,
    totalCopies: 3,
    availableCopies: 1,
    image: "/placeholder.svg?height=200&width=150&text=System+Design"
  },
  {
    id: 4,
    title: "Quản trị kinh doanh hiện đại",
    author: "Phạm Thị D",
    category: "Kinh doanh",
    isbn: "978-0789123456",
    available: true,
    totalCopies: 4,
    availableCopies: 2,
    image: "/placeholder.svg?height=200&width=150&text=Business"
  },
  {
    id: 5,
    title: "Lịch sử Việt Nam",
    author: "Hoàng Văn E",
    category: "Lịch sử",
    isbn: "978-0321654987",
    available: true,
    totalCopies: 6,
    availableCopies: 4,
    image: "/placeholder.svg?height=200&width=150&text=History"
  }
]

export default function BorrowBookPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const bookId = parseInt(params.id as string)
  const book = books.find(b => b.id === bookId)

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    studentId: "",
    borrowDuration: "7",
    notes: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast({
        title: "Đăng ký thành công!",
        description: "Yêu cầu mượn sách của bạn đã được gửi. Chúng tôi sẽ liên hệ trong vòng 24h.",
      })

      // Redirect to dashboard or success page
      router.push("/dashboard")
    } catch (error) {
      toast({
        title: "Có lỗi xảy ra",
        description: "Vui lòng thử lại sau.",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!book || !book.available) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">
            {!book ? "Không tìm thấy sách" : "Sách không có sẵn"}
          </h1>
          <Link href="/">
            <Button>Quay về trang chủ</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href={`/books/${book.id}`}>
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Quay lại
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Đăng ký mượn sách</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Book Info */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Thông tin sách</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden">
                      <img
                        src={book.image || "/placeholder.svg"}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{book.title}</h3>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          <span>{book.author}</span>
                        </div>
                        <div>ISBN: {book.isbn}</div>
                        <div className="flex items-center justify-between">
                          <Badge variant="default">Có sẵn</Badge>
                          <span>{book.availableCopies}/{book.totalCopies} cuốn</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Borrow Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Thông tin đăng ký mượn</CardTitle>
                  <CardDescription>
                    Vui lòng điền đầy đủ thông tin để đăng ký mượn sách
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Họ và tên *</Label>
                        <Input
                          id="fullName"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange("fullName", e.target.value)}
                          placeholder="Nhập họ và tên"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="studentId">Mã sinh viên/CCCD *</Label>
                        <Input
                          id="studentId"
                          value={formData.studentId}
                          onChange={(e) => handleInputChange("studentId", e.target.value)}
                          placeholder="Nhập mã sinh viên hoặc CCCD"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="example@email.com"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Số điện thoại *</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="0123456789"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="borrowDuration">Thời gian mượn *</Label>
                      <Select
                        value={formData.borrowDuration}
                        onValueChange={(value) => handleInputChange("borrowDuration", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn thời gian mượn" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="7">7 ngày</SelectItem>
                          <SelectItem value="14">14 ngày</SelectItem>
                          <SelectItem value="21">21 ngày</SelectItem>
                          <SelectItem value="30">30 ngày</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Ghi chú</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleInputChange("notes", e.target.value)}
                        placeholder="Ghi chú thêm (nếu có)"
                        rows={3}
                      />
                    </div>

                    <div className="bg-muted p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">Lưu ý quan trọng:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Vui lòng mang theo CCCD/thẻ sinh viên khi đến nhận sách</li>
                        <li>• Trả sách đúng hạn để tránh phí phạt</li>
                        <li>• Giữ gín sách, không làm hỏng hoặc mất sách</li>
                        <li>• Liên hệ thư viện nếu cần gia hạn</li>
                      </ul>
                    </div>

                    <div className="flex gap-4">
                      <Link href={`/books/${book.id}`} className="flex-1">
                        <Button variant="outline" className="w-full">
                          Hủy
                        </Button>
                      </Link>
                      <Button 
                        type="submit" 
                        className="flex-1"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Đang xử lý..." : "Đăng ký mượn"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
