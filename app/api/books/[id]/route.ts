import { NextRequest, NextResponse } from 'next/server'

// Hardcoded data - replace with database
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
    language: "Tiếng Việt"
  }
]

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const bookId = parseInt(params.id)
    const book = books.find(b => b.id === bookId)

    if (!book) {
      return NextResponse.json(
        { success: false, error: 'Book not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: book
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const bookId = parseInt(params.id)
    const bookIndex = books.findIndex(b => b.id === bookId)

    if (bookIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Book not found' },
        { status: 404 }
      )
    }

    const body = await request.json()
    const updatedBook = {
      ...books[bookIndex],
      ...body,
      updatedAt: new Date().toISOString()
    }

    books[bookIndex] = updatedBook

    return NextResponse.json({
      success: true,
      data: updatedBook
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const bookId = parseInt(params.id)
    const bookIndex = books.findIndex(b => b.id === bookId)

    if (bookIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Book not found' },
        { status: 404 }
      )
    }

    books.splice(bookIndex, 1)

    return NextResponse.json({
      success: true,
      message: 'Book deleted successfully'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
