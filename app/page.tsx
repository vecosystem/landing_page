import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                  팀 관리를 잘하고 싶을 때, 백호
                </h1>
                <p className="text-xl text-slate-600">정보는 모으고 목표는 사냥하는 팀 프로젝트 관리 툴</p>
                <div className="flex gap-4">
                  <Button asChild size="lg" className="bg-black hover:bg-slate-800">
                    <a href="https://web.vecoservice.shop/onboarding" target="_blank" rel="noopener noreferrer">
                      무료로 시작하기
                    </a>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <Image
                  src="/images/product-interface.png"
                  alt="Veco 제품 UI - 팀 프로젝트 관리 인터페이스"
                  width={600}
                  height={500}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Problem Statement Section */}
        <section className="py-16 px-4 md:px-6 bg-slate-100">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              프로젝트 문서가
              <br />
              여기저기 흩어져
              <br />
              있진 않나요?
            </h2>
            <div className="space-y-4 text-lg text-slate-700">
              <p>{'"회의록은 Notion, 이슈는 Slack, 변경사항은 GitHub..."'}</p>
              <p>{'"기획이 자주 바뀌는데, 전달은 언제나 늦게 되죠."'}</p>
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              팀 프로젝트 관리 툴
              <br />
              백호를 사용해 보세요.
            </h2>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
