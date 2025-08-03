import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="w-full py-6 px-4 md:px-6 border-t bg-slate-50">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Image src="/images/veco-logo-full.png" alt="Veco Logo" width={24} height={24} className="w-6 h-6" />
          <span className="text-lg font-bold text-slate-800">Veco</span>
        </div>

        <div className="flex items-center gap-4 text-sm text-slate-600">
          <span>© 2025 Veco</span>
          <a href="https://pretty-tumbleweed-40b.notion.site/2442d37cca1180959688e0343ab6bd96?source=copy_link" target="_blank" rel="noopener noreferrer" className="hover:text-slate-800">
            이용약관
          </a>
          <a href="https://pretty-tumbleweed-40b.notion.site/2442d37cca118023b7e0f920555e8a17?source=copy_link" target="_blank" rel="noopener noreferrer" className="hover:text-slate-800">
            개인정보처리방침
          </a>
          <a href="https://pretty-tumbleweed-40b.notion.site/2412d37cca1180588ed2c32c351ae509?source=copy_link" target="_blank" rel="noopener noreferrer" className="hover:text-slate-800">
            백호 사용 가이드
          </a>
        </div>
      </div>
    </footer>
  )
}
