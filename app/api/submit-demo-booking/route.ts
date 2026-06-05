import { NextRequest, NextResponse } from 'next/server'
import { JWT } from 'google-auth-library'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Parse credentials from environment
    const credentials = JSON.parse(process.env.GOOGLE_SHEETS_CREDENTIALS || '{}')
    const spreadsheetId = process.env.GOOGLE_SHEETS_ID

    if (!spreadsheetId || !credentials.private_key) {
      throw new Error('Missing Google Sheets configuration')
    }

    // Create JWT client
    const jwtClient = new JWT({
      email: credentials.client_email,
      key: credentials.private_key,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    })

    // Get access token
    const tokens = await jwtClient.authorize()
    const accessToken = tokens.access_token

    // Prepare row data with formatted timestamp
    const now = new Date()
    const timestamp = now.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    })

    const values = [
      [
        timestamp,
        data.firstName,
        data.lastName,
        data.organization,
        data.hospitalClinicName,
        data.businessEmail,
        data.contactNumber,
      ]
    ]

    // Call Google Sheets API directly
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Sheet1!A:G:append?valueInputOption=USER_ENTERED`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ values }),
      }
    )

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error?.message || 'Failed to append to sheet')
    }

    return NextResponse.json({ success: true, message: 'Booking saved!' })
  } catch (error) {
    console.error('Booking error:', error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to submit booking'
      },
      { status: 500 }
    )
  }
}
