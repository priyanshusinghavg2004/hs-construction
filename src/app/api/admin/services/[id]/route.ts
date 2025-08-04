import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';

// GET single service
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const serviceRef = doc(db, 'services', id);
    const serviceSnap = await getDoc(serviceRef);

    if (!serviceSnap.exists()) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }

    const service = {
      id: serviceSnap.id,
      ...serviceSnap.data()
    };

    return NextResponse.json(service);
  } catch (error) {
    console.error('Error fetching service:', error);
    return NextResponse.json(
      { error: 'Failed to fetch service' },
      { status: 500 }
    );
  }
}

// PUT update service
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const serviceRef = doc(db, 'services', id);
    const serviceSnap = await getDoc(serviceRef);

    if (!serviceSnap.exists()) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }

    const updateData = {
      ...body,
      updatedAt: new Date().toISOString()
    };

    await updateDoc(serviceRef, updateData);

    return NextResponse.json({ 
      id,
      message: 'Service updated successfully' 
    });
  } catch (error) {
    console.error('Error updating service:', error);
    return NextResponse.json(
      { error: 'Failed to update service' },
      { status: 500 }
    );
  }
}

// DELETE service
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const serviceRef = doc(db, 'services', id);
    const serviceSnap = await getDoc(serviceRef);

    if (!serviceSnap.exists()) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }

    await deleteDoc(serviceRef);

    return NextResponse.json({ message: 'Service deleted successfully' });
  } catch (error) {
    console.error('Error deleting service:', error);
    return NextResponse.json(
      { error: 'Failed to delete service' },
      { status: 500 }
    );
  }
} 