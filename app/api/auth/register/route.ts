import { NextRequest, NextResponse } from 'next/server'

// Hardcoded users array - replace with database
const users = [
  {
    id: 1,
    name: "Nguyễn Văn Nam",
    email: "demo@email.com",
    password: "123456",
    studentId: "SV001",
    phone: "0123456789",
    role: "student",
    memberSince: "2023-01-15"
  }
]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fullName, email, phone, studentId, password } = body

    // Validate required fields
    const requiredFields = ['fullName', 'email', 'phone', 'studentId', 'password']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Check if user already exists
    const existingUser = users.find(u => u.email === email || u.studentId === studentId)
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User with this email or student ID already exists' },
        { status: 409 }
      )
    }

    // Create new user
    const newUser = {
      id: users.length + 1,
      name: fullName,
      email,
      password, // In real app, hash this password
      studentId,
      phone,
      role: 'student',
      memberSince: new Date().toISOString().split('T')[0]
    }

    users.push(newUser)

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser

    return NextResponse.json({
      success: true,
      data: userWithoutPassword,
      message: 'User registered successfully'
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
