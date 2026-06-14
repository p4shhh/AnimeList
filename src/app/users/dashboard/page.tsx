import { authUserSession } from "@/src/libs/auth-libs"
import Image from "next/image"
import Link from "next/link"

const Page = async () => {
    const user = await authUserSession()

    return (
        <div className="mt-8 text-[#eeeeee] flex flex-col justify-center items-center">
            <h5 className="text-2xl font-bold">Welcome, {user?.name}</h5>

            <Image src={user?.image} alt="..." width={250} height={250} />

            <div className="flex flex-wrap gap-4 py-8">
                <Link
                    href="/users/dashboard/collection"
                    className="bg-[#ffc639] text-[#222831] font-bold px-4 py-3 text-xl"
                >
                    My Collection
                </Link>
                <Link
                    href="/users/dashboard/comment"
                    className="bg-[#ffc639] text-[#222831] font-bold px-4 py-3 text-xl"
                >
                    My Comment
                </Link>
            </div>
        </div>
    )
}