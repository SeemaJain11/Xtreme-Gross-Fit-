import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/connect'
import Member from '@/lib/db/models/Member'

export async function GET(request: NextRequest) {
  try {
    await connectDB()
    const members = await Member.find().populate('userId')
    return NextResponse.json(members)
  } catch (error) {
    console.error('Get members error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch members' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, membershipType, endDate, emergencyContact } = await request.json()

    await connectDB()

    const newMember = new Member({
      userId,
      membershipType,
      endDate: new Date(endDate),
      emergencyContact,
    })

    await newMember.save()

    return NextResponse.json(newMember, { status: 201 })
  } catch (error) {
    console.error('Create member error:', error)
    return NextResponse.json(
      { error: 'Failed to create member' },
      { status: 500 }
    )
  }
}
