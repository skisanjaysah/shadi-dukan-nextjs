
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const IMAGE_GENERATION_MODEL = "gpt-image-1-mini";
const GENERATED_IMAGE_SIZE = "1024x1024";

export async function generateSongCoverImage(title:string, lyrics:string, genres:string) {
  try {
    const genresString = Array.isArray(genres) ? genres.join(", ") : genres;

    const prompt = `
        You're an song cover artist assistant. Your main task is to create engaging and relevant image album covers based on the provided context and user query.
        Your visuals should be eye-catching, relevant, and tailored to the user's needs.
        Your images will contain the song title and elements that reflect the mood and themes of the lyrics. Change the font style of the title to match the visuals and theme.

        Context:
        Song title: "${title}"

        Song lyrics: "${lyrics}"

        User Query:
        Create a striking song cover art that captures the emotion and theme of these lyrics.

        Visual Style:
        ${genresString} music genre album cover art, professional, high quality, modern design.
        `;

    const response:any = await openai.images.generate({
      model: IMAGE_GENERATION_MODEL,
      prompt,
      size: GENERATED_IMAGE_SIZE,
      n: 1,
    });

    const base64Image = response.data[0]?.b64_json;
    if (!base64Image) {
      throw new Error("No image data returned from OpenAI");
    }

    return base64Image;

  } catch (error:any) {
    if (error?.status === 429) {
      console.error("OpenAI RateLimitError:", error);
      throw new Error("OpenAI rate limit exceeded");
    }

    try {
      const parsed = JSON.parse(error.message || "{}");
      if (parsed.error?.code === "rate_limit_exceeded") {
        console.error("OpenAI image model capacity exceeded:", error);
        throw new Error("OpenAI image model capacity exceeded");
      }
    } catch {
      // ignore parse errors
    }

    console.error("Error during OpenAI image generation:", error);
    throw new Error("OpenAI image generation failed");
  }
}