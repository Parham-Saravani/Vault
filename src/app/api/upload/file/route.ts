import { createUserFile, updateUserStorage } from "@/lib/query";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export async function POST(request: Request) {
  try {
    const cookie = await cookies();
    const token = cookie.get("auth-token");
    if (!token?.value) return new Response("Access-Denied", { status: 401 });
    const { name, type, size, filesCount } = await request.json();
    const data = await createUserFile({ token: token.value, name, type, size });
    if (data === "generated") {
      const isStorageUpdated = await updateUserStorage({
        token: token.value,
        size,
        filesCount,
      });
      if (isStorageUpdated === "updated") {
        return new Response(JSON.stringify({ message: "FILE_CREATED" }), {
          status: 201,
        });
      }
    }
    console.log(name, type, size);
  } catch (error) {
    return Response.json(JSON.stringify({ message: "TRY_AGAIN" }), {
      status: 400,
    });
  }
}
