"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { jwtVerify } from "jose"

const useAuth = () => {
    const [loginUserEmail, setLoginUserEmail] = useState("")
    const router = useRouter()

    useEffect(() => {
        const checkToken = async () => {
            const token = localStorage.getItem("token")

            if (!token) {
                router.push("/user/login")
                return
            }

            try {
                const secretKey = new TextEncoder().encode("next-market-app-book")
                const { payload } = await jwtVerify(token, secretKey)
                setLoginUserEmail(payload.email)
            } catch (error) {
                console.log("トークン検証失敗:", error)
                router.push("/user/login")
            }
        }
        checkToken()    
    }, [router])

    return loginUserEmail
}

export default useAuth
