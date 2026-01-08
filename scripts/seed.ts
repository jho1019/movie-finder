import 'dotenv/config'; // Load env vars first
import { openai, supabase } from '../lib/config';
import movies from '../movie-content';

async function createEmbedding(input: string) {
    const embeddingResponse = await openai.embeddings.create({
        model: "text-embedding-ada-002",
        input,
    });
    return embeddingResponse.data[0].embedding;
}

async function seed() {
    console.log('Starting seed process...');

    for (const movie of movies) {
        const { title, releaseYear, content } = movie;
        console.log(`Processing: ${title}`);

        try {
            // Generate embedding
            const embedding = await createEmbedding(content);

            // Insert into Supabase
            const { error } = await supabase
                .from('movies')
                .insert({
                    title,
                    release_year: releaseYear,
                    content,
                    embedding,
                });

            if (error) {
                console.error(`Error inserting ${title}:`, error.message);
            } else {
                console.log(`Successfully inserted: ${title}`);
            }
        } catch (err) {
            console.error(`Failed to process ${title}:`, err);
        }
    }

    console.log('Seed process finished.');
}

seed();
