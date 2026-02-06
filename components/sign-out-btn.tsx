"use client"

import { signOut } from "@/lib/auth-client"
import { DropdownMenuItem } from "./ui/dropdown-menu"
import { useRouter } from "next/navigation"

export default function SignOutButton() {
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.push("/sign-in")
  }

  return (
    <DropdownMenuItem onClick={handleSignOut}>
      Log Out
    </DropdownMenuItem>
  )
}