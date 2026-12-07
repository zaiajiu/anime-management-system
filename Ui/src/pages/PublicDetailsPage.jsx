import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

import { ArrowLeft, Loader2, ImageOff, Edit2, Save, X } from 'lucide-react'
import { fetchPublicAnimeById } from '@/api/publicAnime'

export default function AnimeDetailPage() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [imgError, setImgError] = useState(false)


  // 获取详情数据
  useEffect(() => {
    let alive = true
    setLoading(true)
    fetchPublicAnimeById(id)
      .then((res) => {
        if (!alive) return
        if (res.success) {
            console.log("公共详情页：",res)
          const rawData = Array.isArray(res.data) ? res.data[0] : res.data
          setData(rawData)
        } else {
          throw new Error(res.message || '获取详情失败')
        }
      })
      .catch((err) => {
        if (alive) setError(err.message)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })

    return () => { alive = false }
  }, [id])

  // 统一处理图片地址
  const getImageUrl = (path) => {
    if (!path) return ''
    if (path.indexOf('http') === 0) return path
    return `http://localhost:8080${path}`
  }


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  if (error && !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error || '未找到该动漫信息'}</p>
        <Button variant="outline" onClick={() => navigate(-1)}>返回</Button>
      </div>
    )
  }

  const showFallback = !data.imagePath || imgError

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* 页头 */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </div>
          
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
            {error}
          </div>
        )}

        <Card className="shadow-sm">
          <CardContent className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
              {/* 左侧：封面图 */}
              <div>
                  <div className="w-full aspect-[3/4] rounded-lg border border-slate-200 bg-slate-50 overflow-hidden shadow-sm">
                    {showFallback ? (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                        <ImageOff className="w-10 h-10" strokeWidth={1.5} />
                        <span className="text-sm">暂无封面</span>
                      </div>
                    ) : (
                      <img
                        src={getImageUrl(data.imagePath)}
                        alt={data.animeName}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
              </div>

              {/* 右侧：信息区 */}
              <div className="flex flex-col gap-6">
                  
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2">{data.animeName}</h2>
                      {data.createTime && <p className="text-sm text-slate-400">收录于：{data.createTime.split(' ')[0]}</p>}
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-sm font-semibold text-slate-700 border-b pb-2">简介</h3>
                      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                        {data.animeIntroduction || '暂无简介'}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-sm font-semibold text-slate-700 border-b pb-2">观后感</h3>
                      <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-600 leading-relaxed whitespace-pre-wrap border border-slate-100">
                        {data.animeComment || '暂无观后感'}
                      </div>
                    </div>

              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}