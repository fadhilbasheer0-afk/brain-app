import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Simple health check - return server status
    return NextResponse.json({
      status: 'ok',
      message: 'BRAIN Server is running',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    });
  } catch (error) {
    return NextResponse.json(
      { 
        status: 'error', 
        message: 'Server unavailable' 
      },
      { status: 500 }
    );
  }
}
