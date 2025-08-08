"use client"

import { useState } from "react"
import Link from "next/link"
import { BookOpen, Calendar, Clock, User, Search, Filter } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Hardcoded user data
const currentUser = {
  id: 1,
  name: "Nguyễn Văn Nam",
  email: "nam.nguyen@email.com",
  studentId: "SV001",
  phone: "0123456789",
  memberSince: "2023-01-15"
}

// Hardcoded borrowed books data
const borrowedBooks = [
  {
    id: 1,
    bookId: 1,
    title: "Lập trình JavaScript hiện đại",
    author: "Nguyễn Văn A",
    borrowDate: "2024-01-15",
    dueDate: "2024-01-29",
    status: "borrowed",
    renewCount: 0,
    maxRenew: 2
  },
  {
    id: 2,
    bookId: 4,
    title: "Quản trị kinh doanh hiện đại",
    author: "Phạm Thị D",
    borrowDate: "2024-01-10",
    dueDate: "2024-01-24",
    status: "overdue",
    renewCount: 1,
    maxRenew: 2
  }
]

// Hardcoded borrow history
const borrowHistory = [
  {
    id: 3,
    bookId: 2,
    title: "Thiết kế hệ thống phần mềm",
    author: "Trần Thị B",
    borrowDate: "2023-12-01",
    returnDate: "2023-12-15",
    dueDate: "2023-12-15",
    status: "returned"
  },
  {
    id: 4,
    bookId: 5,
    title: "Lịch sử Việt Nam",
    author: "Hoàng Văn E",
    borrowDate: "2023-11-15",
    returnDate: "2023-11-28",
    dueDate: "2023-11-29",
    status: "returned"
  }
]

// Hardcoded pending requests
const pendingRequests = [
  {
    id: 5,
    bookId: 3,
    title: "Tâm lý học ứng dụng",
    author: "Lê Văn C",
    requestDate: "2024-01-20",
    status: "pending",
    estimatedAvailable: "2024-02-01"
  }
]

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "borrowed":
        return <Badge variant="default">Đang mượn</Badge>
      case "overdue":
        return <Badge variant="destructive">Quá hạn</Badge>
      case "returned":
        return <Badge variant="secondary">Đã trả</Badge>
      case "pending":
        return <Badge variant="outline">Chờ duyệt</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate)
    const today = new Date()
    const diffTime = due.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold">Dashboard</h1>
            </div>
            <nav className="flex items-center gap-4">
              <Link href="/">
                <Button variant="outline">Trang chủ</Button>
              </Link>
              <Button variant="ghost">Đăng xuất</Button>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div>
            <h2 className="text-3xl font-bold mb-2">Chào mừng, {currentUser.name}!</h2>
            <p className="text-muted-foreground">
              Quản lý sách mượn và theo dõi lịch sử của bạn
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center gap-4">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">{borrowedBooks.length}</div>
                    <div className="text-sm text-muted-foreground">Đang mượn</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center gap-4">
                  <Clock className="h-8 w-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {borrowedBooks.filter(book => book.status === "overdue").length}
                    </div>
                    <div className="text-sm text-muted-foreground">Quá hạn</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center gap-4">
                  <Calendar className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold">{borrowHistory.length}</div>
                    <div className="text-sm text-muted-foreground">Đã trả</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-center p-6">
                <div className="flex items-center gap-4">
                  <User className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold">{pendingRequests.length}</div>
                    <div className="text-sm text-muted-foreground">Chờ duyệt</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="current" className="space-y-6">
            <TabsList>
              <TabsTrigger value="current">Sách đang mượn</TabsTrigger>
              <TabsTrigger value="history">Lịch sử mượn</TabsTrigger>
              <TabsTrigger value="requests">Yêu cầu chờ</TabsTrigger>
              <TabsTrigger value="profile">Thông tin cá nhân</TabsTrigger>
            </TabsList>

            {/* Current Borrowed Books */}
            <TabsContent value="current" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Sách đang mượn</CardTitle>
                  <CardDescription>
                    Danh sách các sách bạn đang mượn và thời hạn trả
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {borrowedBooks.length === 0 ? (
                    <div className="text-center py-8">
                      <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-semibold mb-2">Chưa có sách nào</h3>
                      <p className="text-muted-foreground mb-4">
                        Bạn chưa mượn sách nào. Hãy khám phá thư viện!
                      </p>
                      <Link href="/">
                        <Button>Tìm sách</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {borrowedBooks.map((book) => {
                        const daysUntilDue = getDaysUntilDue(book.dueDate)
                        return (
                          <Card key={book.id}>
                            <CardContent className="p-6">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-start gap-4">
                                    <div className="flex-1">
                                      <h3 className="font-semibold text-lg mb-1">
                                        <Link 
                                          href={`/books/${book.bookId}`}
                                          className="hover:text-primary"
                                        >
                                          {book.title}
                                        </Link>
                                      </h3>
                                      <p className="text-muted-foreground mb-2">{book.author}</p>
                                      <div className="flex items-center gap-4 text-sm">
                                        <span>Mượn: {book.borrowDate}</span>
                                        <span>Hạn trả: {book.dueDate}</span>
                                        <span className={daysUntilDue < 0 ? "text-red-600" : daysUntilDue <= 3 ? "text-orange-600" : "text-green-600"}>
                                          {daysUntilDue < 0 
                                            ? `Quá hạn ${Math.abs(daysUntilDue)} ngày`
                                            : daysUntilDue === 0
                                            ? "Hết hạn hôm nay"
                                            : `Còn ${daysUntilDue} ngày`
                                          }
                                        </span>
                                      </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                      {getStatusBadge(book.status)}
                                      <div className="flex gap-2">
                                        {book.renewCount < book.maxRenew && (
                                          <Button size="sm" variant="outline">
                                            Gia hạn ({book.renewCount}/{book.maxRenew})
                                          </Button>
                                        )}
                                        <Button size="sm">
                                          Trả sách
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Borrow History */}
            <TabsContent value="history" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Lịch sử mượn sách</CardTitle>
                  <CardDescription>
                    Danh sách các sách bạn đã mượn trước đây
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Tìm kiếm trong lịch sử..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Lọc theo trạng thái" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Tất cả</SelectItem>
                          <SelectItem value="returned">Đã trả</SelectItem>
                          <SelectItem value="overdue">Quá hạn</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Tên sách</TableHead>
                          <TableHead>Tác giả</TableHead>
                          <TableHead>Ngày mượn</TableHead>
                          <TableHead>Ngày trả</TableHead>
                          <TableHead>Trạng thái</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {borrowHistory.map((book) => (
                          <TableRow key={book.id}>
                            <TableCell className="font-medium">
                              <Link 
                                href={`/books/${book.bookId}`}
                                className="hover:text-primary"
                              >
                                {book.title}
                              </Link>
                            </TableCell>
                            <TableCell>{book.author}</TableCell>
                            <TableCell>{book.borrowDate}</TableCell>
                            <TableCell>{book.returnDate}</TableCell>
                            <TableCell>{getStatusBadge(book.status)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pending Requests */}
            <TabsContent value="requests" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Yêu cầu chờ duyệt</CardTitle>
                  <CardDescription>
                    Các yêu cầu mượn sách đang chờ xử lý
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {pendingRequests.length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-semibold mb-2">Không có yêu cầu nào</h3>
                      <p className="text-muted-foreground">
                        Bạn không có yêu cầu mượn sách nào đang chờ duyệt
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {pendingRequests.map((request) => (
                        <Card key={request.id}>
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-semibold text-lg mb-1">{request.title}</h3>
                                <p className="text-muted-foreground mb-2">{request.author}</p>
                                <div className="flex items-center gap-4 text-sm">
                                  <span>Yêu cầu: {request.requestDate}</span>
                                  <span>Dự kiến có sẵn: {request.estimatedAvailable}</span>
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                {getStatusBadge(request.status)}
                                <Button size="sm" variant="outline">
                                  Hủy yêu cầu
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* User Profile */}
            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Thông tin cá nhân</CardTitle>
                  <CardDescription>
                    Quản lý thông tin tài khoản của bạn
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-sm font-medium">Họ và tên</Label>
                        <div className="mt-1 p-3 bg-muted rounded-md">{currentUser.name}</div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Mã sinh viên</Label>
                        <div className="mt-1 p-3 bg-muted rounded-md">{currentUser.studentId}</div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Email</Label>
                        <div className="mt-1 p-3 bg-muted rounded-md">{currentUser.email}</div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Số điện thoại</Label>
                        <div className="mt-1 p-3 bg-muted rounded-md">{currentUser.phone}</div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Thành viên từ</Label>
                        <div className="mt-1 p-3 bg-muted rounded-md">{currentUser.memberSince}</div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Button>Cập nhật thông tin</Button>
                      <Button variant="outline">Đổi mật khẩu</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
