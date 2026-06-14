"use client"
import { FileSearchIcon } from "@phosphor-icons/react"
import { useRouter } from "next/navigation"

const Page = () => {
    const router = useRouter()
    return (
        <div className="min-h-screen flex justify-center items-center">
            <div className="flex justify-center items-center gap-4 flex-col">
                <FileSearchIcon size={44} className="text-[#ffc639]" />
                <h3 className="text-[#ffc639] text-4xl font-bold">NOT FOUND</h3>
                <button onClick={() => router.back()} className="text-[#eeeeee] hover:text-[#ffc639] transition-all underline">Kembali</button>
            </div>
        </div>
    )
}

export default Page