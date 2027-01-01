import { takeUserStorage } from "@/lib/query";
import { S3Client } from "@aws-sdk/client-s3";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";
import { NextRequest } from "next/server";
import { DatabaseError } from "pg";

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token");
    if (!token) return Response.json("Token Not-found", { status: 401 });
    const { total, used } = await takeUserStorage(token);
    if (used >= total) return Response.json("No more storage");
    const { fileName } = await request.json();
    const s3 = new S3Client({
      region: process.env.S3_REGION!,
      endpoint: process.env.S3_ENDPOINT!,
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY_ID!,
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
      },
    });
    const { url, fields } = await createPresignedPost(s3, {
      Bucket: process.env.S3_BUCKET!,
      Key: fileName,
      Expires: 60,
    });
    return Response.json({ url, fields });
  } catch (error) {
    if (error instanceof DatabaseError) {
      return Response.json("Something happend");
    }
  }
}
