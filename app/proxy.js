import { error } from "console";
import { jwtVerify } from "jose";
import { NextResponse } from "next/server";
 
export async function proxy(request) {
    const token = "eyJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6InRlc3RAZXhhbXBsZS5jb20iLCJleHAiOjE3NzcwODA0ODF9.UYBdRZLIe8N1BiEolPOZbG7Hj-W4iILbjWFizXPNoQk"
    // await request.headers.get("Autherization")?.split(" ")[1]
    if(!token){
        return NextResponse.json({message:"There is no token"})
    } try {
        const secretKey = new TextEncoder().encode("next-market-app-book")
        const decodedJwt = await jwtVerify(token, secretKey)
        console.log(decodedJwt);
        return NextResponse.next()  
    }catch (error){
        console.log(error);
        return NextResponse.json({message:"Error:404"})
    }

    
}

export const config = {
    matcher: ["/api/itme/create","/api/item/update/:path*","/api/item/delete/:path*"]
}

