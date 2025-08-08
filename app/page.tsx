"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, BookOpen, Users, Calendar } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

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
    description: "Hướng dẫn toàn diện về JavaScript ES6+ và các framework hiện đại",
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
    description: "Các nguyên tắc và mẫu thiết kế trong phát triển phần mềm",
    image: "/placeholder.svg?height=200&width=150&text=System+Design"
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
    image: "/placeholder.svg?height=200&width=150&text=Psychology"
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
    description: "Tổng quan lịch sử dân tộc Việt Nam qua các thời kỳ",
    image: "/placeholder.svg?height=200&width=150&text=History"
  }
]

const stats = {
  totalBooks: 20,
  totalMembers: 150,
  booksLent: 45
}

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredBooks, setFilteredBooks] = useState(books)
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = ["all", ...Array.from(new Set(books.map(book => book.category)))]

  useEffect(() => {
    let filtered = books

    if (searchTerm) {
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter(book => book.category === selectedCategory)
    }

    setFilteredBooks(filtered)
  }, [searchTerm, selectedCategory])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">Thư viện Online</h1>
            </div>
            <nav className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="outline">Dashboard</Button>
              </Link>
              <Link href="/login">
                <Button>Đăng nhập</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Chào mừng đến với Thư viện Online</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Khám phá hàng nghìn cuốn sách và đăng ký mượn dễ dàng
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <Card>
              <CardContent className="flex items-center justify-center p-6">
                <div className="text-center">
                  <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold">{stats.totalBooks}</div>
                  <div className="text-sm text-muted-foreground">Tổng số sách</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center justify-center p-6">
                <div className="text-center">
                  <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold">{stats.totalMembers}</div>
                  <div className="text-sm text-muted-foreground">Thành viên</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center justify-center p-6">
                <div className="text-center">
                  <Calendar className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold">{stats.booksLent}</div>
                  <div className="text-sm text-muted-foreground">Sách đang mượn</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm sách theo tên hoặc tác giả..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className="capitalize"
                >
                  {category === "all" ? "Tất cả" : category}
                </Button>
              ))}
            </div>
          </div>

          {/* Books Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <Card key={book.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[3/4] bg-muted">
                  <img
                    src={book.image || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg line-clamp-2">{book.title}</CardTitle>
                    <Badge variant={book.available ? "default" : "secondary"}>
                      {book.available ? "Có sẵn" : "Hết sách"}
                    </Badge>
                  </div>
                  <CardDescription>{book.author}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">
                      Thể loại: {book.category}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Còn lại: {book.availableCopies}/{book.totalCopies}
                    </div>
                    <p className="text-sm line-clamp-2">{book.description}</p>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Link href={`/books/${book.id}`} className="flex-1">
                      <Button variant="outline" className="w-full">
                        Chi tiết
                      </Button>
                    </Link>
                    <Link href={`/borrow/${book.id}`} className="flex-1">
                      <Button 
                        className="w-full" 
                        disabled={!book.available}
                      >
                        Mượn sách
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">Không tìm thấy sách</h3>
              <p className="text-muted-foreground">
                Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
