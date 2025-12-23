import { connect } from "../config/db.config";
import Track from "../model/track";
import { NextRequest, NextResponse } from "next/server";
import { generateSongCoverImage } from "../helpers/generateSongCoverImage";
import fs from "node:fs";
import path from "path";

connect()

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    console.log("bodybodybodybodybodybody", body)

    // STEP 1: Generate Song
    const generateResponse = await fetch(
      `https://api.mureka.ai/v1/song/generate?x-api-key=${process.env.MUREKA_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.MUREKA_API_KEY}`,
        },
        body: JSON.stringify(body),
      }
    );

    const generateData = await generateResponse.json();

    if (!generateResponse.ok) {
      return NextResponse.json(generateData, { status: generateResponse.status });
    }

    const jobId = generateData?.id;
    if (!jobId) {
      return NextResponse.json(
        { error: "Mureka did not return song job ID" },
        { status: 500 }
      );
    }

    console.log("generateDatagenerateDatagenerateDatagenerateDatagenerateData", generateData)

    // STEP 2: Query Song – poll until ready
    let finalResult = null;

    for (let i = 0; i < 10; i++) {
      const queryResponse = await fetch(
        `https://api.mureka.ai/v1/song/query/${jobId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${process.env.MUREKA_API_KEY}`,
          },
        }
      );

      const queryData = await queryResponse.json();

      console.log(`queryDataqueryDataqueryDataqueryData${i}`, queryData)

      if (queryData.status === "succeeded") {
        finalResult = queryData;
        break;
      }

      // Wait before checking again
      await new Promise((r) => setTimeout(r, 10000));
    }



    try {
      const base64Image = await generateSongCoverImage(
        body?.title,
        body?.lyrics,
        body?.genres
      );

      // Convert base64 → buffer
      const imageBuffer = Buffer.from(base64Image, "base64");

      // Ensure /public/upload exists
      const uploadDir = path.join(process.cwd(), "public/upload");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      // Generate filename
      const fileName = `${Date.now()}-${body?.title}.png`;
      const filePath = path.join(uploadDir, fileName);

      // Save file to disk
      fs.writeFileSync(filePath, imageBuffer);

      // Set URL for DB
      body.bannerImage = `/upload/${fileName}`;

      console.log("Saved banner:", body.bannerImage);
    } catch (err: any) {
      console.error("Image Generation Error:", err.message);
    }

    await Track.create({
      title: body.title,
      lyrics: body.lyrics,
      prompt: body.prompt,
      modelType: body.model,
      genre: body.genre,
      mood: body.mood,
      vocal_gender: body.vocal_gender,
      instrument: body.instrument,
      duration: finalResult?.choices[0]?.duration/60000,
      temperature: body.temperature,
      speed: body.speed,
      language: body.language,
      format: body.format,
      tags: body.tags,
      url: finalResult?.choices[0]?.url,
      bannerImage: body.bannerImage,
    });


    if (!finalResult) {
      return NextResponse.json(
        { error: "Song is still processing, try again later." },
        { status: 202 }
      );
    }

    // SUCCESS RESPONSE
    return NextResponse.json(finalResult, { status: 200 });

  } catch (err: any) {
    console.error("SERVER ERROR:", err);

    return NextResponse.json(
      { error: err?.message || "Server error while connecting to Mureka" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const tracks = await Track.find({}).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      count: tracks.length,
      tracks: tracks,
    });
  } catch (err: any) {
    console.error("GET TRACKS ERROR:", err);
    return NextResponse.json(
      { error: "Failed to fetch tracks" },
      { status: 500 }
    );
  }
}

