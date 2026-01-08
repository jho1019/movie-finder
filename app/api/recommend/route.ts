import { NextRequest, NextResponse } from 'next/server';
import { openai, supabase } from '@/lib/config';

export async function POST(request: NextRequest) {
    try {
        const formData = await request.json();

        // Log the form data to the server console
        console.log('=== Movie Recommendation Request ===');
        console.log('Favorite Movie:', formData.favoriteMovie);
        console.log('Movie Preference:', formData.moviePreference);
        console.log('Movie Tone:', formData.movieTone);
        console.log('===================================');

        const query = `${formData.favoriteMovie} ${formData.moviePreference} ${formData.movieTone}`;
        const embedding = await createEmbedding(query);

        const { data } = await supabase.rpc('match_movies', {
            query_embedding: embedding,
            match_threshold: 0.50,
            match_count: 1
        });

        console.log('=== Movie Recommendation Response ===');
        console.log(data);
        console.log('===================================');

        // Return a success response
        return NextResponse.json(
            {
                success: true,
                message: 'Form data received successfully',
                data: data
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

async function createEmbedding(input: string) {
    const embeddingResponse = await openai.embeddings.create({
        model: "text-embedding-ada-002",
        input
    });
    return embeddingResponse.data[0].embedding;
}

