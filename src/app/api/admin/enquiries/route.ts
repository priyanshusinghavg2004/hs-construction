import { NextRequest, NextResponse } from 'next/server'
import { getEnquiries, addEnquiry } from '@/lib/firestore'

// GET all enquiries
export async function GET() {
  try {
    const enquiries = await getEnquiries()
    return NextResponse.json(enquiries)
  } catch (error) {
    console.error('Error fetching enquiries:', error)
    return NextResponse.json(
      { error: 'Failed to fetch enquiries' },
      { status: 500 }
    )
  }
}

// POST new enquiry
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, service, area, message } = body

    const enquiryId = await addEnquiry({
      name,
      email,
      phone,
      service,
      area: parseFloat(area),
      message,
      status: 'new',
      priority: 'medium'
    })

    return NextResponse.json({ 
      success: true, 
      id: enquiryId,
      message: 'Enquiry submitted successfully' 
    })
  } catch (error) {
    console.error('Error creating enquiry:', error)
    return NextResponse.json(
      { error: 'Failed to create enquiry' },
      { status: 500 }
    )
  }
} 