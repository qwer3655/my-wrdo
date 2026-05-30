import { NextResponse } from 'next/server';

export async function GET() {
  try {
    return NextResponse.json(
      { success: true, message: "API is working", data: [] },
      { status: 200 }
    );
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}