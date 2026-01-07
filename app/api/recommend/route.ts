import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const formData = await request.json();

        // Log the form data to the server console
        console.log('=== Movie Recommendation Request ===');
        console.log('Favorite Movie:', formData.favoriteMovie);
        console.log('Movie Preference:', formData.moviePreference);
        console.log('Movie Tone:', formData.movieTone);
        console.log('===================================');

        // Return a success response
        return NextResponse.json(
            {
                success: true,
                message: 'Form data received successfully',
                data: formData
            },
            { status: 200 }
        );
    } catch (error) {
        console.error('Error processing request:', error);
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to process request'
            },
            { status: 500 }
        );
    }
}
