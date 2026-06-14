import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    const adminPassword = process.env.ADMIN_PASSWORD || "CarXLab2024!";
    
    if (password === adminPassword) {
      const response = NextResponse.json({ success: true });
      
      // Set secure HttpOnly session cookie
      const cookieStore = await cookies();
      cookieStore.set("carxlab_admin_session", "authenticated", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 2, // 2 hours
        path: "/",
      });
      
      return response;
    }
    
    return NextResponse.json(
      { success: false, error: "Mot de passe incorrect" },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Erreur serveur" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const cookieStore = await cookies();
  const hasSession = cookieStore.has("carxlab_admin_session");
  return NextResponse.json({ authenticated: hasSession });
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete("carxlab_admin_session");
  return NextResponse.json({ success: true });
}
