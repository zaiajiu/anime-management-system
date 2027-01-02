import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Bookmark } from 'lucide-react'
import { ArrowLeft, Loader2, ImageOff, Edit2, Save, X } from 'lucide-react'
import { fetchPublicAnimeById } from '@/api/publicAnime'
import { fetchSelect,fetchDelete,fetchInsert } from '@/api/favorites'
export default function AnimeDetailPage() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [imgError, setImgError] = useState(false)
  const [isFavorite,setIsFavorite] = useState(false)

  useEffect(()=>{
    fetchSelect(id)
    .then((res)=>{
      if (res.success) {
          setIsFavorite(true)
        } else {
          throw new Error(res.message || '获取收藏状态失败')
        }
    })
  },[isFavorite])
  
  // 获取详情数据
  useEffect(() => {
    let alive = true
    setLoading(true)
    fetchPublicAnimeById(id)
      .then((res) => {
        if (!alive) return
        if (res.success) {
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
const handleFavorite = async (id) => {
  if(isFavorite){
    
    const res = await fetchDelete(id)
    .then((res) =>{
      if(res.success){
        
        if(res.data){
          setIsFavorite(false)
        }
        else{
          setIsFavorite(true)
        }
        console.log("收藏删除成功")
      }else{
        console.log("收藏删除失败")
      }
    })
  }
  else{
    const res = await fetchInsert(id)
    .then((res) =>{
      if(res.success){
        if(res.data){
          setIsFavorite(true)
        }
        else{
          setIsFavorite(false)
        }
        console.log("收藏添加成功")
      }else{
        console.log("收藏添加失败")
      }
    })
  }

  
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
  <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 text-left">
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <span className="text-sm text-slate-500">返回列表</span>
        <>
        {!isFavorite ? (
          <Bookmark className="w-5 h-5 text-slate-400 ml-[80%]" onClick={() => handleFavorite}/>
        ):(
          <Bookmark className="w-5 h-5 text-amber-500 fill-amber-500 ml-[80%]" onClick={() => handleFavorite}/>
          )}
        </>
        
        
      </div>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        <div>
          <div className="w-full aspect-[3/4] rounded-xl bg-slate-100 overflow-hidden shadow-lg">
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

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900!">{data.animeName}</h1>
            <p className="text-sm text-slate-400 mb-4">{data.nameOriginal || '—'}</p>
            <div className="grid grid-cols-[64px_1fr] gap-x-4 gap-y-2 text-sm">
              <span className="text-slate-400">年份</span>
              <span className="text-slate-700">{data.airedDate || '—'}</span>
              <span className="text-slate-400">类型</span>
              <span className="text-slate-700">{data.animeType || '—'}</span>
              <span className="text-slate-400">分级</span>
              <span className="text-slate-700">{data.rating || '—'}</span>
              <span className="text-slate-400">制作</span>
              <span className="text-slate-700">{data.studios || '—'}</span>
              <span className="text-slate-400">原作</span>
              <span className="text-slate-700">{data.originalSource || '—'}</span>
            </div>

            {data.tags && (
              <div className="flex flex-wrap gap-2 mt-4">
                {data.tags.split(/[,，、]/).map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600">
                    {t.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-700 border-b pb-2">简介</h3>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap max-w-prose">
              {data.animeIntroduction || '暂无简介'}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
)
}