import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import connectDB from "../../../utils/database";
import { UserModel } from "../../../utils/schemaModels";

export async function POST(request) {
    try {
        const reqBody = await request.json();
        await connectDB();
        
        const saveUserData = await UserModel.findOne({ email: reqBody.email });

        if (saveUserData && reqBody.password === saveUserData.password) {
            const secretKey = new TextEncoder().encode("next-market-app-book");
            const payload = { email: reqBody.email };
            
            const token = await new SignJWT(payload)
                .setProtectedHeader({ alg: "HS256" })
                .setExpirationTime("1d")
                .sign(secretKey);
            
            return NextResponse.json({ 
                message: "ログイン成功", 
                token: token 
            });
        } else {
            return NextResponse.json({ 
                message: "ログイン失敗：IDまたはパスワードが間違っている" 
            }, { status: 401 });
        }
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: "ログイン失敗" }, { status: 500 });
    }

    
}














// import { NextResponse } from "next/server";
// import { SignJWT } from "jose"
// import connectDB from "../../../utils/database";
// import { UserModel } from "../../../utils/schemaModels";

// export async function POST(request) {
//     const reqBody = await request.json()
//  try {
//     await connectDB()
//     console.log("検索しようとしているメールアドレス:", `[${reqBody.email}]`);
//     const saveUserData = await UserModel.findOne({ email: reqBody.email });
//     console.log("入力:", reqBody.password, " DB:", saveUserData?.password);
//     console.log(saveUserData);
//         if (saveUserData && reqBody.password === saveUserData.password) {
//             const secretKey = new TextEncoder().encode("next-market-app-book");
//             const payload = { email: reqBody.email };
            
//             const token = await new SignJWT(payload)
//                 .setProtectedHeader({ alg: "HS256" })
//                 .setExpirationTime("1d")
//                 .sign(secretKey);
                
//             console.log("生成されたトークン:", token);
//         return NextResponse.json({ message: "ログイン成功", token: token });
//     } else {
//     return NextResponse.json({ message: "ログイン失敗：IDまたはパスワードが間違っている" }, { status: 401 });
//     }
// } catch (err){
//     console.log(err);
//     return NextResponse.json({ message: "ログイン失敗" }, { status: 500 });
//  }
// }   
