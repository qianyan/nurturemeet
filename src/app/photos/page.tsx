"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, Upload, Sparkles, Download, Copy, Check, Image as ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

interface Photo {
  id: string
  url: string
  file: File
}

interface PhotoGroup {
  category: string
  photos: Photo[]
  caption: string
}

export default function PhotosPage() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [groups, setGroups] = useState<PhotoGroup[]>([])
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const newPhotos: Photo[] = files.map((file) => ({
      id: Math.random().toString(36).substring(7),
      url: URL.createObjectURL(file),
      file,
    }))
    setPhotos((prev) => [...prev, ...newPhotos])
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files).filter((f) =>
      f.type.startsWith("image/")
    )
    const newPhotos: Photo[] = files.map((file) => ({
      id: Math.random().toString(36).substring(7),
      url: URL.createObjectURL(file),
      file,
    }))
    setPhotos((prev) => [...prev, ...newPhotos])
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const analyzePhotos = async () => {
    setIsAnalyzing(true)
    // TODO: Implement AI analysis
    // For now, mock the result
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setGroups([
      {
        category: "户外活动",
        photos: photos.slice(0, 3),
        caption: "今天阳光明媚，孩子们在户外玩得特别开心！看他们奔跑的身影，充满了活力和快乐。户外活动不仅锻炼了身体，还培养了孩子们的社交能力和团队合作精神。",
      },
      {
        category: "午餐时间",
        photos: photos.slice(3),
        caption: "午餐时间到！孩子们今天都很棒，大部分都吃完了自己的饭菜。良好的饮食习惯从小培养，看到他们津津有味地吃饭，真是一件开心的事。",
      },
    ])
    setIsAnalyzing(false)
  }

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id))
  }

  const copyCaption = async (id: string, caption: string) => {
    await navigator.clipboard.writeText(caption)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50">
      <header className="border-b border-orange-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            <span>返回首页</span>
          </Link>
          <h1 className="text-xl font-bold text-orange-500">照片整理</h1>
          <div className="w-20" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {groups.length === 0 ? (
          <>
            {/* Upload Area */}
            <Card
              className="mb-6 border-2 border-dashed border-orange-200 bg-orange-50/50 hover:bg-orange-50 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <CardContent className="py-16">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                    <Upload className="w-10 h-10 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    点击或拖拽上传照片
                  </h3>
                  <p className="text-gray-500">支持 JPG、PNG 格式，可批量上传</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Selected Photos */}
            {photos.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">
                    已选择 {photos.length} 张照片
                  </h2>
                  <Button
                    onClick={analyzePhotos}
                    disabled={isAnalyzing}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    {isAnalyzing ? (
                      <>
                        <span className="animate-spin mr-2">⏳</span>
                        分析中...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        AI 智能分析
                      </>
                    )}
                  </Button>
                </div>
                <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
                  {photos.map((photo) => (
                    <div key={photo.id} className="relative group">
                      <img
                        src={photo.url}
                        alt="上传的照片"
                        className="w-full aspect-square object-cover rounded-xl shadow-sm"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          removePhoto(photo.id)
                        }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-sm"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Results */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                分析完成！共生成 {groups.length} 组配文
              </h2>
              <Button
                onClick={() => {
                  setGroups([])
                  setPhotos([])
                }}
                variant="outline"
              >
                重新上传
              </Button>
            </div>

            {groups.map((group, index) => (
              <Card key={index} className="mb-6">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                      {group.category}
                    </span>
                    <span className="text-gray-400 text-sm">
                      {group.photos.length} 张照片
                    </span>
                  </div>

                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-4">
                    {group.photos.map((photo) => (
                      <img
                        key={photo.id}
                        src={photo.url}
                        alt="照片"
                        className="w-full aspect-square object-cover rounded-lg"
                      />
                    ))}
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-gray-700 leading-relaxed">{group.caption}</p>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyCaption(`caption-${index}`, group.caption)}
                      className="flex-1"
                    >
                      {copiedId === `caption-${index}` ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          已复制
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-2" />
                          复制配文
                        </>
                      )}
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </>
        )}
      </main>
    </div>
  )
}
