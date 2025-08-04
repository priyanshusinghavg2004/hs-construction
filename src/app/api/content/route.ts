import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, doc, getDocs, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';

// GET - Fetch all content
export async function GET() {
  try {
    const contentRef = collection(db, 'websiteContent');
    const snapshot = await getDocs(contentRef);
    
    const content: any = {};
    snapshot.forEach((doc) => {
      content[doc.id] = { id: doc.id, ...doc.data() };
    });
    
    return NextResponse.json(content);
  } catch (error) {
    console.error('Error fetching content:', error);
    return NextResponse.json({ error: 'Failed to fetch content' }, { status: 500 });
  }
}

// POST - Create or update content
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { section, data } = body;
    
    if (!section || !data) {
      return NextResponse.json({ error: 'Section and data are required' }, { status: 400 });
    }
    
    const contentRef = doc(db, 'websiteContent', section);
    await setDoc(contentRef, {
      ...data,
      updatedAt: new Date().toISOString()
    });
    
    return NextResponse.json({ success: true, message: 'Content updated successfully' });
  } catch (error) {
    console.error('Error updating content:', error);
    return NextResponse.json({ error: 'Failed to update content' }, { status: 500 });
  }
} 