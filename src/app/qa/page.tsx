"use client"

import { useState, useRef, useEffect } from "react"
import { Mic, MicOff, Copy, Check, Lightbulb, Loader2 } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

const FAQ_ITEMS = [
  {
    id: "1",
    question: "孩子今天午餐吃得怎么样？",
    answer: "家长您好，孩子今天午餐吃得很好，基本都吃完了。特别是喜欢今天的胡萝卜炒肉，胃口比之前好多了。我们在学校也会继续鼓励孩子尝试各种蔬菜。",
  },
  {
    id: "2",
    question: "孩子午睡了吗？睡了多久？",
    answer: "今天孩子午睡情况良好，大约睡了2小时。入睡很快，睡眠质量也不错，醒来后精神状态很好。",
  },
  {
    id: "3",
    question: "孩子今天和其他小朋友相处得怎么样？",
    answer: "孩子今天表现很棒，主动和小朋友分享玩具，还帮助了其他小朋友。社交能力在逐步提高，和同伴相处越来越融洽。",
  },
  {
    id: "4",
    question: "孩子今天学到了什么新东西？",
    answer: "今天我们学习了认识数字和颜色，孩子对颜色特别感兴趣，能准确辨认出红、黄、蓝三种颜色。回家可以继续巩固一下哦！",
  },
]

export default function QAPage() {
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const answerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const generateAnswer = async (q: string) => {
    if (!q.trim()) return

    setIsGenerating(true)
    // TODO: Implement AI generation
    // For now, simulate with preset responses
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Check if it matches any FAQ
    const faqMatch = FAQ_ITEMS.find((item) =>
      q.toLowerCase().includes(item.question.slice(0, 5).toLowerCase())
    )

    const generatedAnswer = faqMatch
      ? faqMatch.answer
      : `家长您好，关于您提到的"${q}"问题，${getRandomResponse()}`

    setAnswer(generatedAnswer)
    setIsGenerating(false)

    // Scroll to answer
    setTimeout(() => {
      answerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
    }, 100)
  }

  const getRandomResponse = () => {
    const responses = [
      "这是一个很好的问题。每个孩子的发展节奏不同，我们会继续关注并支持孩子的成长。如果您有任何具体担忧，欢迎随时和我们沟通。",
      "感谢您的关心。孩子在这方面表现稳定，我们会继续鼓励和引导。建议家长在家也可以多和孩子互动，共同促进孩子的发展。",
      "这个问题很重要。我们会在学校继续关注，也建议家长在家配合，我们一起努力帮助孩子成长。",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(answer)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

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

    // Simulate voice transcription
    const transcribedQuestions = [
      "孩子今天在学校表现怎么样？",
      "孩子吃饭情况如何？",
      "孩子和其他小朋友相处得好吗？",
    ]
    const transcribed = transcribedQuestions[Math.floor(Math.random() * transcribedQuestions.length)]
    setQuestion(transcribed)
    setRecordingTime(0)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      <header className="border-b border-purple-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-xl font-bold text-center text-purple-600">💬 家长问答助手</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Quick FAQ */}
        <div className="mb-6">
          <p className="text-sm text-gray-500 mb-3">常見问题，点击快速使用：</p>
          <div className="flex flex-wrap gap-2">
            {FAQ_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setQuestion(item.question)
                  generateAnswer(item.question)
                }}
                className="px-3 py-1.5 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-full text-sm transition-colors"
              >
                {item.question.slice(0, 10)}...
              </button>
            ))}
          </div>
        </div>

        {/* Voice Input */}
        <div className="flex justify-center mb-6">
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
              isRecording
                ? "bg-red-500 animate-pulse"
                : "bg-gradient-to-br from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 shadow-lg"
            }`}
          >
            {isRecording ? (
              <MicOff className="w-10 h-10 text-white" />
            ) : (
              <Mic className="w-10 h-10 text-white" />
            )}
          </button>
        </div>

        {isRecording && (
          <div className="text-center mb-4">
            <p className="text-2xl font-mono text-red-500">{formatTime(recordingTime)}</p>
            <p className="text-sm text-gray-400">正在录音...</p>
          </div>
        )}

        {/* Question Input */}
        <div className="mb-4">
          <Textarea
            placeholder="输入家长的问题，或按住上方按钮说话..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="min-h-[100px] resize-none"
          />
        </div>

        {/* Generate Button */}
        <Button
          onClick={() => generateAnswer(question)}
          disabled={!question.trim() || isGenerating}
          className="w-full bg-purple-500 hover:bg-purple-600 h-12 text-base"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              生成中...
            </>
          ) : (
            "生成回复建议"
          )}
        </Button>

        {/* Answer */}
        {answer && (
          <div ref={answerRef} className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-2xl border-2 border-purple-200 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-5 h-5 text-yellow-500" />
                <h3 className="font-semibold text-gray-800">建议回复</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">{answer}</p>
              <Button
                onClick={copyToClipboard}
                variant="outline"
                className="w-full"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    已复制到剪贴板
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    一键复制
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="mt-8 text-center text-sm text-gray-400">
          <p>💡 提示：将本页面添加到微信收藏，随时快速使用</p>
        </div>
      </main>
    </div>
  )
}
