import { NextResponse } from "next/server";
import connectDB from "@/app/utils/database"
import { ItemModel } from "@/app/utils/schemaModels";

export async function PUT(request, context) {
    const reqBody = await request.json()
    try {
        await connectDB()
        const { id } = await context.params
        if (!id) {
            return NextResponse.json({ message: "IDが指定されていません" }, { status: 400 })
        }
        const singleItem = await ItemModel.findById(id)
        if (!singleItem) {
            return NextResponse.json({ message: "アイテムが見つかりません" }, { status: 404 })
        }
        if (singleItem.email === reqBody.email) {
            await ItemModel.findByIdAndUpdate(id, reqBody)
            return NextResponse.json({message:"アイテム更新成功"})
        } else {
            return NextResponse.json({message:"他のユーザーのアイテムは編集できません"})
        }
          
    } catch (err) {
        console.error(err) 
        return NextResponse.json({message:"アイテム更新失敗"})
        
    }
}