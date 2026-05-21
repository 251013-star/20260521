"use client"
import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation" 
import Image from "next/image"   
import useAuth from "../../../utils/useAuth"

const DeleteItem = () => {
    const params = useParams()
    const itemId = params?.id
    const [title, setTitle] = useState("")
    const [price, setPrice] = useState("")
    const [image, setImage] = useState("")
    const [description, setDescription] = useState("")
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(true)

    const router = useRouter()
    const loginUserEmail = useAuth() 

    useEffect(() => {
        if (!itemId) return

        const getSingleItem = async(id) => {
            try {
                const response = await fetch(`/api/item/readsingle/${id}`, {cache: "no-store"})
                const jsonData = await response.json()
                const singleItem = jsonData.singleItem
                if (!singleItem) {
                    console.error("アイテムが見つかりません")
                    setLoading(false)
                    return
                }
                setTitle(singleItem.title || "")
                setPrice(singleItem.price || "")
                setImage(singleItem.image || "")
                setDescription(singleItem.description || "")
                setEmail(singleItem.email || "")
            } catch (error) {
                console.error("アイテム取得エラー:", error)
            } finally {
                setLoading(false)
            }
        }

        getSingleItem(itemId)
    }, [itemId]) 

    const handleSubmit = async(e) => {
        e.preventDefault() 
        if (!itemId) {
            alert("不正なアイテムIDです")
            return
        }

        try{
            const response = await fetch(`/api/item/delete/${itemId}`, {
                method: "DELETE",
                headers: { 
                    "Accept": "application/json", 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({
                    email: loginUserEmail 
                })
            })
            const jsonData = await response.json()
            alert(jsonData.message)  
            router.push("/") 
            router.refresh()
        }catch(error){
            console.error("削除エラー:", error)
            alert("アイテム削除失敗") 
        }
    }

    if (loading) {
        return <div className="loading">読み込み中...</div>
    }

    if (!itemId) {
        return <h1>不正なアイテムです</h1>
    }

    if (loginUserEmail !== email) {
        console.log("ログインユーザー:", loginUserEmail, "アイテム所有者:", email)
        return <h1>権限がありません</h1>
    }

    return (
        <div>
            <h1 className="page-title">アイテム削除</h1>
            <form onSubmit={handleSubmit}>
                <h2>{title}</h2>
                <Image src={image || "/img1.jpg"} width={750} height={500} alt="item-image" priority/>
                <h3>¥{price}</h3>
                <p>{description || "説明はありません"}</p>
                <button>削除</button>
            </form>
        </div>
    )   
}

export default DeleteItem