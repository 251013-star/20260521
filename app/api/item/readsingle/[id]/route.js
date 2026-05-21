import { NextResponse } from "next/server";
import connectDB from "@/app/utils/database"
import { ItemModel } from "@/app/utils/schemaModels";

export async function GET(request, context) {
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

        return NextResponse.json({message:"アイテム読み取り成功", singleItem:singleItem})
    } catch (err) {
        console.log(err)
        return NextResponse.json({message:"アイテム読み取り失敗"}, { status: 500 })
    }
}
    




