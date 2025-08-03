import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Image from "next/image"

export default function ProductPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">왜 백호인가요?</h1>
            <p className="text-xl text-slate-600">저희의 핵심 가치는 '속도'와 '협업'입니다</p>
          </div>

          {/* Section 1: Task Setting */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative">
              <Image
                src="/images/task-setting-ui.png"
                alt="해야 할 일 설정 - Veco 업무 관리 인터페이스"
                width={500}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-slate-900">해야 할 일 설정</h2>
              <p className="text-lg text-slate-600">
                지금 당장 우리 팀의 '이슈'를
                <br />
                빠르게 생성하세요.
              </p>
            </div>
          </div>

          {/* Section 2: Goal Setting */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-4 lg:order-1">
              <h2 className="text-3xl font-bold text-slate-900">목표 설정</h2>
              <p className="text-lg text-slate-600">
                우리 팀의 이슈를
                <br />왜 해야하는지, 무엇이 목표인지를
                <br />
                구체화하세요.
              </p>
            </div>
            <div className="relative lg:order-2">
              <Image
                src="/images/goal-setting-ui.png"
                alt="목표 설정 - Veco 프로젝트 목표 관리"
                width={500}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Section 3: External Tool Integration */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="/images/external-tools-ui.png"
                alt="외부 툴 연동 - Veco 통합 관리 시스템"
                width={500}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-slate-900">외부 툴 연동</h2>
              <p className="text-lg text-slate-600">
                사용해야 하는 외부 툴을 연결하여,
                <br />
                흩어진 정보를 한번에 관리하세요
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
