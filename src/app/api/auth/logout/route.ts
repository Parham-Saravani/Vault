import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const token = request.cookies.get("auth-token");
  if (!token) return Response.json("Token Not-found", { status: 401 });
  return Response.json("LOGOUT_SUCCESSFUL", {
    headers: {
      "Set-Cookie": `auth-token=${token.value};HttpOnly; Secure; Path=/; Max-Age=0`,
    },
  });
}
