import { NextRequest, NextResponse } from 'next/server'

// Hardcoded data - replace with database
const borrowRecords = [
  {
    id: 1,
    userId: 1,
    bookId: 1,
    borrowDate: "2024-01-15",
    dueDate: "2024-01-29",
    returnDate: null,
    status: "borrowed",
    renewCount: 0,
    maxRenew: 2,
    notes: "",
    createdAt: "2024-01-15T00:00:00Z"
  }
]

const users = [
  {
    id: 1,
    name: "Nguyễn Văn Nam",
    email: "nam.nguyen@email.com",
    studentId: "SV001",
    phone: "0123456789"
  }
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const status = searchParams.get('status')

    let filteredRecords = [...borrowRecords]

    if (userId) {
      filteredRecords = filteredRecords.filter(record => record.userId === parseInt(userId))
    }

    if (status) {
      filteredRecords = filteredRecords.filter(record => record.status === status)
    }

    return NextResponse.json({
      success: true,
      data: filteredRecords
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
    const requiredFields = ['userId', 'bookId', 'borrowDuration']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Check if user exists
    const user = users.find(u => u.id === body.userId)
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      )
    }

    // Calculate due date
    const borrowDate = new Date()
    const dueDate = new Date(borrowDate)
    dueDate.setDate(dueDate.getDate() + parseInt(body.borrowDuration))

    // Create new borrow record
    const newRecord = {
      id: borrowRecords.length + 1,
      userId: body.userId,
      bookId: body.bookId,
      borrowDate: borrowDate.toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0],
      returnDate: null,
      status: 'pending', // pending -> approved -> borrowed -> returned
      renewCount: 0,
      maxRenew: 2,
      notes: body.notes || '',
      createdAt: new Date().toISOString()
    }

    borrowRecords.push(newRecord)

    return NextResponse.json({
      success: true,
      data: newRecord,
      message: 'Borrow request created successfully'
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
