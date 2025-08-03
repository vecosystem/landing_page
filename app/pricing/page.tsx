import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "무료",
      description: "무료로 백호를 체험해 보세요.\n개인, 소규모 팀 사용에 적합합니다",
      features: ["이슈, 목표 생성 가능", "팀원 초대 무제한", "Github & Slack 연동 가능"],
      buttonText: "무료로 시작하기",
      buttonVariant: "default" as const,
      highlighted: false,
    },
    {
      name: "베이직",
      price: "공개 예정",
      description: "소규모 팀이나 프리랜서가\n사용하기에 적합합니다",
      features: ["공개 예정"],
      buttonText: "문의하기",
      buttonVariant: "outline" as const,
      highlighted: true,
    },
    {
      name: "프로",
      price: "공개 예정",
      description: "성장하는 비즈니스를 위한 더 많은\n기능을 제공합니다",
      features: ["공개 예정"],
      buttonText: "문의하기",
      buttonVariant: "outline" as const,
      highlighted: false,
    },
    {
      name: "엔터프라이즈",
      price: "협의",
      description: "기업 고객을 위한 맞춤형\n솔루션입니다",
      features: ["공개 예정"],
      buttonText: "문의하기",
      buttonVariant: "outline" as const,
      highlighted: false,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">가격 안내</h1>
            <div className="space-y-2 text-lg text-slate-600">
              <p>오픈 베타 기간 동안 백호를 무료로 체험해 보세요.</p>
              <p>추후 요금제별 세부 기능을 안내 드릴 예정입니다.</p>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${plan.highlighted ? "border-green-500 border-2" : "border-slate-200"}`}
              >
                <CardHeader className="text-center">
                  <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
                  <div className="text-2xl font-bold text-slate-900">{plan.price}</div>
                  <p className="text-sm text-slate-600 whitespace-pre-line">{plan.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {plan.buttonText === "무료로 시작하기" ? (
                    <Button asChild className={`w-full ${plan.name === "Free" ? "bg-black hover:bg-slate-800" : ""}`} variant={plan.buttonVariant}>
                      <a href="https://veco-eight.vercel.app/onboarding" target="_blank" rel="noopener noreferrer">{plan.buttonText}</a>
                    </Button>
                  ) : plan.buttonText === "문의하기" ? (
                    <Button asChild className={`w-full ${plan.name === "스타터" ? "bg-black hover:bg-slate-800" : ""}`} variant={plan.buttonVariant}>
                      <a href="https://www.instagram.com/veco_system?igsh=MW42N3VpYXJ0ZjhrMw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer">
                        {plan.buttonText}
                      </a>
                    </Button>
                  ) : (
                    <Button
                      className={`w-full ${plan.name === "스타터" ? "bg-black hover:bg-slate-800" : ""}`}
                      variant={plan.buttonVariant}
                    >
                      {plan.buttonText}
                    </Button>
                  )}
                  <div className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-slate-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Footer Notes */}
          <div className="text-center space-y-2 text-sm text-slate-600">
            <p>* 요금제별 제공 기능은 추후 변경될 수 있습니다.</p>
            <p>* 오픈 베타에서 사용한 데이터는 정식 오픈 이후에도 보존됩니다.</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
