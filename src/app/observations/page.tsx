"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Mic, MicOff, Copy, Check, Trash2, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"

const CHILDREN = ["小明", "小红", "小华", "小李", "小王", "小张"]

const CATEGORIES = [
  { id: "diet", name: "饮食", emoji: "🍔", color: "bg-orange-100 text-orange-700" },
  { id: "sleep", name: "睡眠", emoji: "😴", color: "bg-blue-100 text-blue-700" },
  { id: "mood", name: "情绪", emoji: "😊", color: "bg-pink-100 text-pink-700" },
  { id: "social", name: "社交", emoji: "👫", color: "bg-purple-100 text-purple-700" },
  { id: "learning", name: "学习", emoji: "📚", color: "bg-green-100 text-green-700" },
  { id: "health", name: "健康", emoji: "🏥", color: "bg-red-100 text-red-700" },
]

interface Observation {
  id: string
  childName: string
  category: typeof CATEGORIES[0]
  content: string
  timestamp: Date
}

export default function ObservationsPage() {
  const [selectedChild, setSelectedChild] = useState(CHILDREN[0])
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)
  const [observations, setObservations] = useState<Observation[]>([
    {
      id: "1",
      childName: "小明",
      category: CATEGORIES[0],
      content: "小明午餐吃得很好，特别喜欢胡萝卜炒肉，建议回家可以继续鼓励尝试蔬菜。胃口比之前好多了！",
      timestamp: new Date(Date.now() - 3600000),
    },
  ])
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder

      mediaRecorder.ondataavailable = (event) => {
        // TODO: Handle audio data for AI transcription
      }

      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => {
          if (prev >= 60) {
            stopRecording()
            return 60
          }
          return prev + 1
        })
      }, 1000)
    } catch (err) {
      console.error("Error accessing microphone:", err)
      alert("无法访问麦克风，请检查权限设置")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop()
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop())
    }
    setIsRecording(false)
    if (timerRef.current) clearInterval(timerRef.current)

    // Simulate AI processing
    setIsProcessing(true)
    setTimeout(() => {
      const newObservation: Observation = {
        id: Math.random().toString(36).substring(7),
        childName: selectedChild,
        category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
        content: `${selectedChild}今天在课堂上表现很积极，主动回答问题，和小朋友相处愉快。继续鼓励这种积极的学习态度！`,
        timestamp: new Date(),
      }
      setObservations((prev) => [newObservation, ...prev])
      setIsProcessing(false)
      setRecordingTime(0)
    }, 1500)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const copyToClipboard = async (id: string, content: string) => {
    await navigator.clipboard.writeText(content)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const deleteObservation = (id: string) => {
    setObservations((prev) => prev.filter((o) => o.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-orange-50">
      <header className="border-b border-pink-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            <span>返回首页</span>
          </Link>
          <h1 className="text-xl font-bold text-pink-500">观察叮嘱</h1>
          <div className="w-20" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Child Selector */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <label className="text-sm text-gray-600 mb-2 block">选择孩子</label>
            <div className="flex flex-wrap gap-2">
              {CHILDREN.map((child) => (
                <button
                  key={child}
                  onClick={() => setSelectedChild(child)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedChild === child
                      ? "bg-pink-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {child}
                </button>
              ))}
              <button className="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 flex items-center gap-1">
                <Plus className="w-3 h-3" />
                添加
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Voice Recording */}
        <Card className="mb-6 border-2 border-pink-200">
          <CardContent className="p-8 text-center">
            {isProcessing ? (
              <div className="py-8">
                <div className="animate-spin text-4xl mb-4">⏳</div>
                <p className="text-gray-600">AI 正在转录整理中...</p>
              </div>
            ) : (
              <>
                <div
                  className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center mb-6 transition-all ${
                    isRecording
                      ? "bg-red-500 animate-pulse cursor-pointer"
                      : "bg-gradient-to-br from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 cursor-pointer"
                  }`}
                  onClick={isRecording ? stopRecording : startRecording}
                >
                  {isRecording ? (
                    <MicOff className="w-12 h-12 text-white" />
                  ) : (
                    <Mic className="w-12 h-12 text-white" />
                  )}
                </div>
                <p className="text-gray-700 mb-2">
                  {isRecording ? "点击停止录音" : "长按开始说话"}
                </p>
                {isRecording && (
                  <p className="text-2xl font-mono text-red-500 mb-2">
                    {formatTime(recordingTime)}
                  </p>
                )}
                <p className="text-sm text-gray-400">
                  最长 60 秒 • 支持方言和口音
                </p>
              </>
            )}
          </CardContent>
        </Card>

        {/* Recent Observations */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            最近记录
          </h2>
        </div>

        {observations.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center text-gray-400">
              <p>暂无观察记录，点击上方按钮开始记录</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {observations.map((obs) => (
              <Card key={obs.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-lg">
                        {obs.category.emoji}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{obs.childName}</h3>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-full text-xs ${obs.category.color}`}>
                            {obs.category.name}
                          </span>
                          <span className="text-xs text-gray-400">
                            {obs.timestamp.toLocaleTimeString("zh-CN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(obs.id, obs.content)}
                      >
                        {copiedId === obs.id ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-400" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteObservation(obs.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed pl-13">{obs.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
