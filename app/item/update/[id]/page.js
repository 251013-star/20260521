"use client"
import { useState, useEffect, use } from "react" // 1. use を追加
import { useRouter } from "next/navigation" 
import useAuth from "@/app/utils/useAuth" 

const UpdateItem = (context) => {
    // 2. paramsをアンラップする
    const params = use(context.params)
    const id = params.id

    const [title, setTitle] = useState("")
    const [price, setPrice] = useState("")
    const [image, setImage] = useState("")
    const [description, setDescription] = useState("")
    const [email, setEmail] = useState("")
    const [loading, setLoanding] = useState(false)

    const router = useRouter()
    const loginUserEmail = useAuth() 

    useEffect(() => {
        const getSingleItem = async(itemId) => {
            try {
                const response = await fetch(`/api/item/readsingle/${itemId}`, { cache: "no-store" })
                const jsonData = await response.json()
                const singleItem = jsonData.singleItem
                setTitle(singleItem.title)
                setPrice(singleItem.price)
                setImage(singleItem.image)
                setDescription(singleItem.description)
                setEmail(singleItem.email)
                setLoanding(true)
            } catch (err) {
                console.error("データ取得エラー:", err)
            }
        }
        getSingleItem(id)
    }, [id]) 

    const handleSubmit = async(e) => {
        e.preventDefault()
        try{
            const response = await fetch(`/api/item/update/${id}`, {
                method: "PUT",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({
                    title: title,
                    price: price,
                    image: image,
                    description: description,
                    email: loginUserEmail
                })
            })
            const jsonData = await response.json()
            alert(jsonData.message)
            router.push("/")
            router.refresh()
        }catch{
            alert("アイテム編集失敗")
        }
    }

    if(loading){
        if(loginUserEmail === email){
            return ( 
                <div>
                    <h1 className="page-title">アイテム削除</h1>
                    <form onSubmit={handleSubmit}>
                        <h2>{title}</h2>
                        <image src={image} width={750} height={500} alt="item-image" priority/>
                        <h3>¥{price}</h3>
                        <p>{description}</p>
                        <button>削除</button>
                    </form>
                </div>
            )
        } else {
            return <h1>権限がありません</h1>
        }
    } else {
        return <h1>Loading...</h1>
    }

    
    if (!title) return <h1>読み込み中...</h1>

    if(loginUserEmail === email){ 
        return (
            <div>
                <h1 className="page-title">アイテム編集</h1>
                <form onSubmit={handleSubmit}>
                    <input value={title} onChange={(e) => setTitle(e.target.value)} type="text" name="title" placeholder="アイテム名" required/>
                    <input value={price} onChange={(e) => setPrice(e.target.value)} type="text" name="price" placeholder="価格" required/>
                    <input value={image} onChange={(e) => setImage(e.target.value)} type="text" name="image" placeholder="画像" required/>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} name="description" rows={15} placeholder="商品説明" required></textarea>
                    <button>編集</button>
                </form>
            </div>
        )
    }else{                            
        return (
        <div>
            <h1>権限がありません</h1>
            <p>ログイン中: {loginUserEmail}</p>
            <p>アイテム作成者: {email}</p>
        </div>
    )  
    }  
}

export default UpdateItem
