import { NextRequest, NextResponse } from 'next/server'

// Hardcoded users - replace with database
const users = [
  {
    id: 1,
    name: "Nguyễn Văn Nam",
    email: "demo@email.com",
    password: "123456", // In real app, this should be hashed
    studentId: "SV001",
    phone: "0123456789",
    role: "student",
    memberSince: "2023-01-15"
  },
  {
    id: 2,
    name: "Admin User",
    email: "admin@email.com",
    password: "admin123",
    studentId: "ADMIN001",
    phone: "0987654321",
    role: "admin",
    memberSince: "2023-01-01"
  }
]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Find user
    const user = users.find(u => u.email === email && u.password === password)
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // In real app, generate JWT token
    const token = `fake-jwt-token-${user.id}`
    
    // Remove password from response
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json({
      success: true,
      data: {
        user: userWithoutPassword,
        token
      },
      message: 'Login successful'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
