import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const publicRoutes = ["/", "/about-course", "/pricing", "/waitlist"]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow public routes
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }

  // Redirect everything else to waitlist
  return NextResponse.redirect(new URL("/waitlist", request.url))
}

export const config = {
  matcher: [
    /*
     Match all routes except:
     - next internal files
     - static assets
    */
    "/((?!_next|favicon.ico|images|icons).*)",
  ],
}
