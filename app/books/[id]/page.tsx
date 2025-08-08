"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Calendar, User, BookOpen, Hash } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

// Hardcoded data (same as homepage)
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
    description: "Hướng dẫn toàn diện về JavaScript ES6+ và các framework hiện đại. Cuốn sách này sẽ giúp bạn nắm vững các khái niệm cơ bản và nâng cao của JavaScript, từ cú pháp ES6+ đến các framework như React, Vue, và Angular.",
    image: "/placeholder.svg?height=400&width=300&text=JS+Book",
    publishedYear: 2023,
    pages: 450,
    publisher: "NXB Công nghệ",
    language: "Tiếng Việt"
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
    description: "Các nguyên tắc và mẫu thiết kế trong phát triển phần mềm",
    image: "/placeholder.svg?height=400&width=300&text=System+Design",
    publishedYear: 2022,
    pages: 380,
    publisher: "NXB Khoa học",
    language: "Tiếng Việt"
  },
  {
    id: 3,
    title: "Tâm lý học ứng dụng",
    author: "Lê Văn C",
    category: "Tâm lý",
    isbn: "978-0456789123",
    available: false,
    totalCopies: 2,
    availableCopies: 0,
    description: "Ứng dụng tâm lý học trong cuộc sống và công việc",
    image: "/placeholder.svg?height=400&width=300&text=Psychology",
    publishedYear: 2021,
    pages: 320,
    publisher: "NXB Tâm lý",
    language: "Tiếng Việt"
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
    description: "Các chiến lược và phương pháp quản trị doanh nghiệp",
    image: "/placeholder.svg?height=400&width=300&text=Business",
    publishedYear: 2023,
    pages: 520,
    publisher: "NXB Kinh tế",
    language: "Tiếng Việt"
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
    description: "Tổng quan lịch sử dân tộc Việt Nam qua các thời kỳ",
    image: "/placeholder.svg?height=400&width=300&text=History",
    publishedYear: 2022,
    pages: 680,
    publisher: "NXB Lịch sử",
    language: "Tiếng Việt"
  }
]

export default function BookDetailPage() {
  const params = useParams()
  const bookId = parseInt(params.id as string)
  const book = books.find(b => b.id === bookId)

  if (!book) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Không tìm thấy sách</h1>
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
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Quay lại
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Chi tiết sách</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Book Image */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden mb-4">
                  <img
                    src={book.image || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant={book.available ? "default" : "secondary"}>
                      {book.available ? "Có sẵn" : "Hết sách"}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {book.availableCopies}/{book.totalCopies} cuốn
                    </span>
                  </div>
                  <Link href={`/borrow/${book.id}`}>
                    <Button className="w-full" disabled={!book.available}>
                      {book.available ? "Đăng ký mượn" : "Hết sách"}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Book Details */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
                <div className="flex items-center gap-4 text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    <span>{book.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{book.publishedYear}</span>
                  </div>
                  <Badge variant="outline">{book.category}</Badge>
                </div>
              </div>

              <Separator />

              <div>
                <h2 className="text-xl font-semibold mb-3">Mô tả</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {book.description}
                </p>
              </div>

              <Separator />

              <div>
                <h2 className="text-xl font-semibold mb-4">Thông tin chi tiết</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Hash className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">ISBN</span>
                      </div>
                      <span className="text-muted-foreground">{book.isbn}</span>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Số trang</span>
                      </div>
                      <span className="text-muted-foreground">{book.pages} trang</span>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Nhà xuất bản</span>
                      </div>
                      <span className="text-muted-foreground">{book.publisher}</span>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Ngôn ngữ</span>
                      </div>
                      <span className="text-muted-foreground">{book.language}</span>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Separator />

              <div>
                <h2 className="text-xl font-semibold mb-4">Tình trạng sách</h2>
                <Card>
                  <CardContent className="p-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">{book.totalCopies}</div>
                        <div className="text-sm text-muted-foreground">Tổng số</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">{book.availableCopies}</div>
                        <div className="text-sm text-muted-foreground">Có sẵn</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-orange-600">{book.totalCopies - book.availableCopies}</div>
                        <div className="text-sm text-muted-foreground">Đang mượn</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
