"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function Navigation() {
  return (
    <header className="flex h-16 w-full items-center justify-between px-4 md:px-6 border-b">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/veco-logo-full.png" alt="Veco Logo" width={32} height={32} className="w-8 h-8" />
          <span className="text-xl font-bold text-slate-800">Veco</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/product" className="text-sm font-medium hover:text-slate-600">
            제품 소개
          </Link>
          <Link href="/pricing" className="text-sm font-medium hover:text-slate-600">
            가격 안내
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-slate-600">
              고객센터 <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <a href="https://pretty-tumbleweed-40b.notion.site/2412d37cca1180588ed2c32c351ae509?source=copy_link" target="_blank" rel="noopener noreferrer">
                  백호 사용 가이드
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <Button asChild className="bg-black hover:bg-slate-800">
          <a href="https://veco-eight.vercel.app/onboarding" target="_blank" rel="noopener noreferrer">무료로 시작하기</a>
        </Button>
      </div>
    </header>
  )
}
