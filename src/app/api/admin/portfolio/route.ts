import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, orderBy } from 'firebase/firestore';

export async function GET() {
  try {
    const portfolioRef = collection(db, 'portfolio');
    const q = query(portfolioRef, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    const portfolio = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return NextResponse.json(portfolio);
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    return NextResponse.json({ error: 'Failed to fetch portfolio' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Add timestamp
    const portfolioData = {
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const portfolioRef = collection(db, 'portfolio');
    const docRef = await addDoc(portfolioRef, portfolioData);

    return NextResponse.json({ 
      id: docRef.id, 
      message: 'Portfolio item added successfully' 
    });
  } catch (error) {
    console.error('Error adding portfolio item:', error);
    return NextResponse.json({ error: 'Failed to add portfolio item' }, { status: 500 });
  }
} 