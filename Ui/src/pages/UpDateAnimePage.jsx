import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { ArrowLeft, Loader2, ImageOff, Edit2, Save, X,ImagePlus } from 'lucide-react'
import { fetchAnimeById, updateAnime } from '@/api/anime'

export default function AnimeDetailPage() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  

  const [isEditing, setIsEditing] = useState(false) // 是否处于编辑模式
  const [editData, setEditData] = useState({})      // 编辑时的表单数据
  const [newFile, setNewFile] = useState(null)      // 选中的新图片
  const [preview, setPreview] = useState('')        // 新图片本地预览
  const [imgError, setImgError] = useState(false)
  const [submitting, setSubmitting] = useState(false)



  // 获取详情数据
  useEffect(() => {
    let alive = true
    setLoading(true)
    fetchAnimeById(id)
      .then((res) => {
        if (!alive) return
        if (res.success) {
          
          const rawData = Array.isArray(res.data) ? res.data[0] : res.data
          setData(rawData)
          // 初始化编辑表单数据
          setEditData({
            animeName: rawData.animeName || '',
            animeIntroduction: rawData.animeIntroduction || '',
            animeComment: rawData.animeComment || '',
            animeName: data.animeName || '',
            animeIntroduction: data.animeIntroduction || '',
            animeComment: data.animeComment || '',
            nameOriginal: data.nameOriginal || '',
            airedDate: data.airedDate || '',
            animeType: data.animeType || '',
            rating: data.rating || '',
            studios: data.studios || '',
            originalSource: data.originalSource || '',
            tags: data.tags || '',
            status: data.status || '',
            score: data.score ?? '',
            ratingCount: data.ratingCount ?? '',
          })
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

  // 处理文本输入
  const handleChange = (key) => (e) => {
    setEditData((prev) => ({ ...prev, [key]: e.target.value }))
  }

  // 选图片
  const handleImageChange = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    setNewFile(f)
    setPreview(URL.createObjectURL(f))
  }

  // 点击取消编辑
  const handleCancelEdit = () => {
    setIsEditing(false)
    setNewFile(null)
    setPreview('')
    // 还原表单数据
    setEditData({
      animeName: data.animeName || '',
      animeIntroduction: data.animeIntroduction || '',
      animeComment: data.animeComment || '',
      nameOriginal: data.nameOriginal || '',
      airedDate: data.airedDate || '',
      animeType: data.animeType || '',
      rating: data.rating || '',
      studios: data.studios || '',
      originalSource: data.originalSource || '',
      tags: data.tags || '',
      status: data.status || '',
      score: data.score ?? '',
      ratingCount: data.ratingCount ?? '',
    })
  }

  // 提交修改
  const handleSave = async () => {
  if (!editData.animeName.trim()) return setError('动漫名称不能为空')
  setSubmitting(true)
  setError('')
  try {
    // 1. 组装普通对象
    const updateParams = {
      animeName: editData.animeName,
      animeIntroduction: editData.animeIntroduction,
      animeComment: editData.animeComment,
      image: newFile, // 如果没有选新图，这就是 null
      nameOriginal: editData.nameOriginal,
      animeType: editData.animeType,
      airedDate: editData.airedDate,
      rating: editData.rating,
      studios: editData.studios,
      originalSource: editData.originalSource,
    }

    // 2. 直接把普通对象传给接口
    const res = await updateAnime(id, updateParams)
    
    if (res.success) {
      console.log("修改：",res)
      setIsEditing(false)
      setData((prevData) => ({
        ...prevData, 
        animeName: editData.animeName,
        animeIntroduction: editData.animeIntroduction,
        animeComment: editData.animeComment,
        nameOriginal: editData.nameOriginal,
        animeType: editData.animeType,
        airedDate: editData.airedDate,
        rating: editData.rating,
        studios: editData.studios,
        originalSource: editData.originalSource,
        imagePath: res.data?.imagePath || prevData.imagePath
      }))
      toast.success("修改成功")
      useEffect(() => {
  console.log("data 真正更新了：", data)
}, [data])
    }
  } catch (err) {
    toast.error("修改失败")
  } finally {
    setSubmitting(false)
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
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* 页头 */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {isEditing ? '编辑动漫' : '动漫详情'}
              </h1>
            </div>
          </div>
          
          {/* 编辑/保存按钮 */}
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)} className="gap-2">
              <Edit2 className="w-4 h-4" /> 编辑
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleCancelEdit} disabled={submitting} className="gap-2">
                <X className="w-4 h-4" /> 取消
              </Button>
              <Button onClick={handleSave} disabled={submitting} className="gap-2">
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                保存
              </Button>
            </div>
          )}
        </div>




        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
            {error}
          </div>
        )}





      {!isEditing ? (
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
            <p className="text-sm text-slate-400 mb-4">{data.nameOriginal || 'null'}</p>
            <div className="grid grid-cols-[64px_1fr] gap-x-4 gap-y-2 text-sm">
              <span className="text-slate-400">年份</span>
              <span className="text-slate-700">{data.airedDate || 'null'}</span>
              <span className="text-slate-400">类型</span>
              <span className="text-slate-700">{data.animeType || 'null'}</span>
              <span className="text-slate-400">分级</span>
              <span className="text-slate-700">{data.rating || 'null'}</span>
              <span className="text-slate-400">制作</span>
              <span className="text-slate-700">{data.studios || 'null'}</span>
              <span className="text-slate-400">原作</span>
              <span className="text-slate-700">{data.originalSource || 'null'}</span>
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
      ):(
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        <div>
          <div className="w-full aspect-[3/4] rounded-xl bg-slate-100 overflow-hidden shadow-lg">
            {showFallback ? (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                <ImageOff className="w-10 h-10" strokeWidth={1.5} />
                <span className="text-sm">暂无封面</span>
              </div>
            ) : (
              <label className="block cursor-pointer group relative">
      <div className="w-full aspect-[3/4] rounded-xl bg-slate-100 overflow-hidden shadow-lg border-2 border-dashed border-indigo-300 hover:border-indigo-500 transition-colors">
        {preview ? (
          // 选了新图，先预览新图
          <img src={preview} alt="预览" className="w-full h-full object-cover" />
        ) : !showFallback ? (
          // 没选新图，显示原图，并盖一层遮罩提示
          <>
            <img
              src={getImageUrl(data.imagePath)}
              alt={data.animeName}
              className="w-full h-full object-cover opacity-70 group-hover:opacity-50 transition-opacity"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white font-medium bg-black/30 gap-1.5">
              <ImagePlus className="w-7 h-7" />
              <span className="text-sm">点击更换封面</span>
            </div>
          </>
        ) : (
          // 原本没图，直接提示上传
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-2">
            <ImagePlus className="w-10 h-10" strokeWidth={1.5} />
            <span className="text-sm">点击上传封面</span>
          </div>
        )}
      </div>
      {/* 隐藏的文件选择框，点上面的 label 会触发它 */}
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="hidden"
      />
    </label>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <Input className="text-2xl font-bold text-slate-900!" value={editData.animeName} onChange={(e) => setEditData((prev) => ({ ...prev, animeName: e.target.value }))}/>
            
            <div className="grid grid-cols-[64px_1fr] gap-x-4 gap-y-2 text-sm">
             <span className="text-slate-400">原名</span>
             <Input value={editData.nameOriginal} onChange={(e) => setEditData((prev) => ({ ...prev, nameOriginal: e.target.value }))}/> 
              <span className="text-slate-400">年份</span>
              <Input value={editData.airedDate} onChange={(e) => setEditData((prev) => ({ ...prev, airedDate: e.target.value }))}/>
              <span className="text-slate-400">类型</span>
              <Input value={editData.animeType} onChange={(e) => setEditData((prev) => ({ ...prev, animeType: e.target.value }))}/>
              <span className="text-slate-400">分级</span>
              <Input value={editData.rating} onChange={(e) => setEditData((prev) => ({ ...prev, rating: e.target.value }))}/>
              <span className="text-slate-400">制作</span>
              <Input value={editData.studios} onChange={(e) => setEditData((prev) => ({ ...prev, studios: e.target.value }))}/>
              <span className="text-slate-400">原作</span>
              <Input value={editData.originalSource} onChange={(e) => setEditData((prev) => ({ ...prev, originalSource: e.target.value }))}/>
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
              <input value={editData.animeIntroduction} onChange={(e) => setEditData((prev) => ({ ...prev, animeIntroduction: e.target.value }))}/>
          </div>
        </div>
      </div>
      )}
      </div>
    </div>
  )
}