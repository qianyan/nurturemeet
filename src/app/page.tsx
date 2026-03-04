import Link from "next/link"
import { Camera, Mic, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50" suppressHydrationWarning>
      <header className="border-b border-orange-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center">
              <span className="text-white text-xl" suppressHydrationWarning>{'🌱'}</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent" suppressHydrationWarning>
              NurtureMeet
            </h1>
          </div>
          <p className="text-sm text-gray-500 mt-1 ml-12" suppressHydrationWarning>{'幼师 AI 助手'}</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4" suppressHydrationWarning>
            {'让每一次沟通都充满温度'}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto" suppressHydrationWarning>
            {'帮助幼师整理孩童照片、记录观察叮嘱、回答家长问题'}
            <br />
            {'用 AI 让家园沟通更高效、更有爱'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Link href="/photos" className="group">
            <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-2 hover:border-orange-200">
              <CardContent className="pt-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Camera className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl mb-2" suppressHydrationWarning>{'照片整理'}</CardTitle>
                <p className="text-gray-600 text-sm" suppressHydrationWarning>
                  {'上传照片，AI 智能识别、分类并生成温馨配文'}
                </p>
                <div className="mt-4 text-orange-500 text-sm font-medium flex items-center gap-1" suppressHydrationWarning>
                  {'开始使用 '}<span className="group-hover:translate-x-1 transition-transform" suppressHydrationWarning>{'→'}</span>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/observations" className="group">
            <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-2 hover:border-pink-200">
              <CardContent className="pt-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-400 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Mic className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl mb-2" suppressHydrationWarning>{'观察叮嘱'}</CardTitle>
                <p className="text-gray-600 text-sm" suppressHydrationWarning>
                  {'语音输入观察记录，AI 转录整理成结构化评语'}
                </p>
                <div className="mt-4 text-pink-500 text-sm font-medium flex items-center gap-1" suppressHydrationWarning>
                  {'开始使用 '}<span className="group-hover:translate-x-1 transition-transform" suppressHydrationWarning>{'→'}</span>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/qa" className="group">
            <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-2 hover:border-purple-200">
              <CardContent className="pt-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl mb-2" suppressHydrationWarning>{'家长问答'}</CardTitle>
                <p className="text-gray-600 text-sm" suppressHydrationWarning>
                  {'FAQ 快捷查询，AI 生成个性化回复建议'}
                </p>
                <div className="mt-4 text-purple-500 text-sm font-medium flex items-center gap-1" suppressHydrationWarning>
                  {'开始使用 '}<span className="group-hover:translate-x-1 transition-transform" suppressHydrationWarning>{'→'}</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm" suppressHydrationWarning>
            {'💡 提示：将 '}<code className="bg-gray-100 px-2 py-1 rounded">{'/qa'}</code>{' 页面添加到微信收藏，随时快速回答家长问题'}
          </p>
        </div>
      </main>

      <footer className="border-t border-gray-100 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
          <p suppressHydrationWarning>{'NurtureMeet - 用 AI 让家园沟通更有温度 ❤️'}</p>
        </div>
      </footer>
    </div>
  )
}
