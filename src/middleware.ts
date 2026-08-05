import { auth } from "@/auth";

export default auth((req) => {
  console.log("Middleware worked at: ", req.nextUrl.pathname);
});

export const config = {
  matcher: ["/login"],
};