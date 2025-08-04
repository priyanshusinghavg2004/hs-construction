import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET single enquiry
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const enquiry = await prisma.enquiry.findUnique({
      where: { id }
    })

    if (!enquiry) {
      return NextResponse.json(
        { error: 'Enquiry not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(enquiry)
  } catch (error) {
    console.error('Error fetching enquiry:', error)
    return NextResponse.json(
      { error: 'Failed to fetch enquiry' },
      { status: 500 }
    )
  }
}

// PUT update enquiry
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { name, email, phone, service, area, message, status, priority } = body

    const enquiry = await prisma.enquiry.update({
      where: { id },
      data: {
        name,
        email,
        phone,
        service,
        area: parseFloat(area),
        message,
        status,
        priority
      }
    })

    return NextResponse.json(enquiry)
  } catch (error) {
    console.error('Error updating enquiry:', error)
    return NextResponse.json(
      { error: 'Failed to update enquiry' },
      { status: 500 }
    )
  }
}

// DELETE enquiry
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await prisma.enquiry.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Enquiry deleted successfully' })
  } catch (error) {
    console.error('Error deleting enquiry:', error)
    return NextResponse.json(
      { error: 'Failed to delete enquiry' },
      { status: 500 }
    )
  }
} 