import { NextRequest, NextResponse } from 'next/server'

// Hardcoded data for demo - replace with database queries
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
    publishedYear: 2023,
    pages: 450,
    publisher: "NXB Công nghệ",
    language: "Tiếng Việt",
    createdAt: "2023-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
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
    publishedYear: 2022,
    pages: 380,
    publisher: "NXB Khoa học",
    language: "Tiếng Việt",
    createdAt: "2023-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    let filteredBooks = [...books]

    // Filter by search term
    if (search) {
      filteredBooks = filteredBooks.filter(book =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase()) ||
        book.isbn.includes(search)
      )
    }

    // Filter by category
    if (category && category !== 'all') {
      filteredBooks = filteredBooks.filter(book => book.category === category)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedBooks = filteredBooks.slice(startIndex, endIndex)

    return NextResponse.json({
      success: true,
      data: paginatedBooks,
      pagination: {
        page,
        limit,
        total: filteredBooks.length,
        totalPages: Math.ceil(filteredBooks.length / limit)
      }
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['title', 'author', 'category', 'isbn', 'totalCopies']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Create new book (in real app, save to database)
    const newBook = {
      id: books.length + 1,
      ...body,
      availableCopies: body.totalCopies,
      available: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    books.push(newBook)

    return NextResponse.json({
      success: true,
      data: newBook
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
