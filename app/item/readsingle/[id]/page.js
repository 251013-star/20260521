import Image from "next/image"  
import Link from "next/link" 
import { headers } from "next/headers"

const getSingleItem = async(id) => {
    console.log("Find... ID:", id) 
    const headersInstance = await headers()
    const host = headersInstance.get('host')
    const response = await fetch(`http://${host}/api/item/readsingle/${id}`)
    const jsonData = await response.json() 
    console.log("Fetch API:", jsonData) 
    return jsonData.singleItem
}


const ReadSingleItem = async(context) => {
    const resolvedParams = await context.params
    const singleItem = await getSingleItem(resolvedParams.id)
    
    if (!singleItem) return <h1>アイテムが見つかりませんでした</h1>
    return (
        <div className="grid-container-si">
            <title>{singleItem.title}</title>
            <meta name="description" content="{singleItem.description}"></meta>
            <div>
                <Image src={singleItem.image} width={750} height={500} alt="item-image" priority/>
            </div>
            <div>
                <h1>{singleItem.title}</h1>
                <h2>¥{singleItem.price}</h2>
                <hr/>
                <p>{singleItem.description || singleItem.descrition || "説明なし"}</p>
                <div>
                    <Link href={`/item/update/${singleItem._id}`}>アイテム編集</Link>
                    <Link href={`/item/delete/${singleItem._id}`}>アイテム削除</Link>
                </div>
            </div>
        </div>
    )
}

export default ReadSingleItem
