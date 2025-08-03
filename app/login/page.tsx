import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Image src="/images/veco-logo-full.png" alt="Veco Logo" width={48} height={48} className="w-12 h-12" />
            <span className="text-2xl font-bold text-slate-800">Veco</span>
          </div>
          <h1 className="text-xl font-medium text-slate-900">나의 작업실을 생성해봐요</h1>
        </div>

        {/* Login Buttons */}
        <div className="space-y-4">
          <Button
            variant="outline"
            className="w-full h-12 text-base font-medium border-slate-300 hover:bg-slate-50 bg-transparent"
          >
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-white rounded border flex items-center justify-center">
                <span className="text-xs font-bold text-slate-600">G</span>
              </div>
              구글로 계속하기
            </div>
          </Button>

          <Button className="w-full h-12 text-base font-medium bg-yellow-400 hover:bg-yellow-500 text-black">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              </div>
              카카오톡으로 계속하기
            </div>
          </Button>
        </div>

        {/* Terms Link */}
        <div className="text-center">
          <Link href="/terms" className="text-sm text-slate-500 hover:text-slate-700 underline underline-offset-2">
            이용약관 & 데이터 처리 동의
          </Link>
        </div>
      </div>
    </div>
  )
}
