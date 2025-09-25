import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: { studentId: string } }
) {
  const studentId = params.studentId

  try {
    const response = await fetch(`http://localhost:8000/match-mentor/${studentId}`);
    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: data.detail || 'Failed to fetch from backend' }, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
