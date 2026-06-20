import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/connect'
import Attendance from '@/lib/db/models/Attendance'
import Member from '@/lib/db/models/Member'

export async function POST(request: NextRequest) {
  try {
    const { memberId, checkInTime, workoutType } = await request.json()

    await connectDB()

    const member = await Member.findById(memberId)
    if (!member) {
      return NextResponse.json(
        { error: 'Member not found' },
        { status: 404 }
      )
    }

    const attendance = new Attendance({
      memberId,
      checkInTime: checkInTime || new Date(),
      workoutType,
    })

    await attendance.save()

    return NextResponse.json(attendance, { status: 201 })
  } catch (error) {
    console.error('Check-in error:', error)
    return NextResponse.json(
      { error: 'Failed to record attendance' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const memberId = searchParams.get('memberId')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    let query: any = {}

    if (memberId) {
      query.memberId = memberId
    }

    if (startDate && endDate) {
      query.checkInTime = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      }
    }

    const attendance = await Attendance.find(query).populate('memberId')

    return NextResponse.json(attendance)
  } catch (error) {
    console.error('Get attendance error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch attendance records' },
      { status: 500 }
    )
  }
}
