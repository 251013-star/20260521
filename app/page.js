"use client" 
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"

const ReadAllItems = () => {
    const [allItems, setAllItems] = useState([])

    useEffect(() => {
        const getAllItems = async () => {
            try {
                const response = await fetch("/api/item/readall", { cache: "no-store" })
                const jsonData = await response.json()
                setAllItems(jsonData.allItems || [])
            } catch (error) {
                console.error("データの取得に失敗しました:", error)
            }
        }
        getAllItems()
    }, [])

    if (allItems.length === 0) {
        return <div className="loading">アイテムを読み込んでいます...</div>
    }

    return (
        <div>
            <header className="header">
                <h1>Next Market</h1>
                <Link href="/user/login">
                    <button className="login-button">ログイン</button>
                </Link>
            </header>
            <div className="grid-container-in">
                {allItems.map(item => (
                    <Link href={`/item/readsingle/${item._id}`} key={item._id}>
                        <Image 
                            src={(item.image && item.image.startsWith('/')) ? item.image : "/img1.jpg"} 
                            width={750} 
                            height={500} 
                            alt="item-image" 
                            priority 
                        />
                        <div> 
                            <h2>¥{item.price}</h2>
                            <h3>{item.title}</h3>
                            <p>{item.description ? item.description.substring(0, 80) + "..." : "説明はありません"}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
} 

export default ReadAllItems
