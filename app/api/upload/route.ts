import { NextRequest, NextResponse } from "next/server";
import { uploadImage } from "../helpers/multer";
import { promisify } from "util";

// Force Node.js runtime (required for Multer)
export const runtime = "nodejs";

// Convert Multer to a Promise
const uploadMiddleware = uploadImage.single("image");
const multerPromise = promisify(uploadMiddleware);

export async function POST(req: NextRequest) {
  try {
    // 1. Convert NextRequest → Node Request
    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No image uploaded" },
        { status: 400 }
      );
    }

    // 2. Convert File → Buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // 3. Create fake req/res objects for Multer
    const fakeReq: any = { file: null };
    const fakeRes: any = {};

    fakeReq.body = {};
    fakeReq.file = {
      fieldname: "image",
      originalname: file.name,
      buffer,
      mimetype: file.type,
    };

    // 4. Run Multer manually
    await multerPromise(fakeReq, fakeRes);

    // Saved file name
    const uploadedFile = fakeReq.file;

    return NextResponse.json(
      {
        message: "Upload Successful",
        fileName: uploadedFile.filename,
        fileUrl: "/upload/" + uploadedFile.filename,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: "SERVER ERROR", details: error.message },
      { status: 500 }
    );
  }
}
