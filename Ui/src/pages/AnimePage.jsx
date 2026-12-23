import { useEffect, useState } from 'react';
import { fetchAnimeList,fetchAnimeByName,fetchAnimeCount,fetchAnimeCountByName,deleteAnimeBatch } from '@/api/anime'
import AnimeCard from '@/components/AnimeCard';
import { Input } from '@/components/ui/input'
import { Plus, Search, ArrowDownWideNarrow, ArrowUpNarrowWide,Edit2,X,Check, CheckSquare, Trash2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from '@/components/ui/pagination'
export default function LoginPage() {
  const [searchParams, setSearchParams] = useSearchParams()
      // 从 URL 读取参数
  const keyword = searchParams.get('keyword') || ''
  const sortField = searchParams.get('sortField') || 'id'
  const sortOrder = searchParams.get('sortOrder') || 'DESC'
  const currentPage = parseInt(searchParams.get('page') || '1', 10)
  
  

  // 搜索框本地状态
  const [inputValue, setInputValue] = useState(keyword)
  const [searchResult, setSearchResult] = useState([]);
  var listState = useState([]);
  var list = listState[0];
  var setList = listState[1];
  const navigate = useNavigate()
  const [selectedIds, setSelectedIds] = useState([])//删除id

//   var [searchMode, setSearchMode] = useState(false)   // 是否进入搜索状态
//   var [keyword, setKeyword] = useState('')            // 搜索关键字
//   var [searchResult, setSearchResult] = useState([])  // 搜索结果
//   var [sortField, setSortField] = useState('id')        // 排序字段，默认 id
//   var [sortOrder, setSortOrder] = useState('DESC') // 排序方向，默认倒序
//   // 当前页码，默认第 1 页
//   const [currentPage, setCurrentPage] = useState(1);
  const [isEditing, setIsEditing] = useState(false) 
  // 后端返回的总条数，用来算总页数
  const [total, setTotal] = useState(0);
  // 用于“跳转”输入框的值
  const [jumpPage, setJumpPage] = useState('');

  const PAGE_SIZE = 9; 
  const totalPages = Math.ceil(total / PAGE_SIZE) || 1;
  
const toggleSelect = (id) => {
  setSelectedIds((prev) => {
    if (prev.includes(id)) {
      return prev.filter((x) => x !== id)   // 返回剔除后的新数组
    } else {
      return [...prev, id]                  // 返回新增后的新数组
    }
  })
}

  useEffect(function(){
    fetchAnimeList(currentPage, sortField, sortOrder)
    .then(function(res){
        if(res.success){
            setList(res.data);
        }
    });
  }, [sortField, sortOrder, currentPage]);

  // 搜索请求
    useEffect(() => {
      if (!keyword.trim()) {
        setSearchResult([]);
        return;
      }
      fetchAnimeByName(keyword, currentPage, sortField, sortOrder).then((res) => {
        if (res.success) setSearchResult(res.data)
      })
    }, [keyword, currentPage, sortField, sortOrder])
  
    // 获取总数
    useEffect(() => {
      if(keyword.trim() !== ''){
          fetchAnimeCountByName(keyword).then((res) => {
            if (res.success) {
              setTotal(res.data); 
            }
          });
      }else{
          fetchAnimeCount().then((res) => {
            if (res.success) {
              setTotal(res.data); 
            }
          });
      } 
    }, [keyword]); 

   useEffect(() => {
    setInputValue(keyword)
  }, [keyword])
 // 统一更新 URL 参数
  const updateUrlParams = (newParams) => {
    const nextParams = {
      keyword: keyword,
      sortField,
      sortOrder,
      page: currentPage,
      ...newParams
    }
    
    if (!nextParams.keyword) delete nextParams.keyword;
    if (nextParams.page == 1) delete nextParams.page;

    setSearchParams(nextParams)
  }
  

    // 防抖搜索
  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputValue !== keyword) {
        updateUrlParams({ keyword: inputValue, page: 1 })
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [inputValue])

const handleBatchDelete = async () => {
  if (selectedIds.length === 0) return

  if (!window.confirm(`确定要删除选中的 ${selectedIds.length} 部动漫吗？删除后无法恢复。`)) {
    return
  }

  // 确认后才继续调接口
  const res = await deleteAnimeBatch(selectedIds)
  .then((res) => {
    console.log("删除：",res.success);
    if(res.success){
        toast.info("删除成功")
        setIsEditing(false)
        navigate(0)
    }
    if(!res.success){
        toast.error("删除失败")
    }
  });
  
}

    // 计算要显示的页码（包含省略号）
    const getPageNumbers = () => {
        if (totalPages <= 7) {
            // 页数少，全部显示
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        // 页数多时：
        // 1. 当前页靠近开头
        if (currentPage <= 3) {
            return [1, 2, 3, 4, '...', totalPages];
        }
        // 2. 当前页靠近结尾
        if (currentPage >= totalPages - 2) {
            return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        }
        // 3. 当前页在中间
        return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
        };
        const displayList = keyword.trim() !== '' ? searchResult : list
  

  return (
    
    <div >
        <div className="flex items-center gap-3 mb-6">
            
            {/* 搜索框 */}
            <div className="flex items-center w-full max-w-sm px-3 py-2 border border-slate-300 rounded-md focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all bg-white">
                <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2" />{/**搜索图标 */}
                <Input
                    type="text"
                    placeholder="搜索动漫名称..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)} 
                    onBlur={() => {
                        if (!inputValue.trim()) {
                            updateUrlParams({ keyword: '', page: 1 })
                        }
                    }}
                    className="pl-9 select-none border-0 focus-visible:ring-0 shadow-none"
                />
            </div>
            {/* 排序下拉框 */}
                <select
                    value={sortField}
                    onChange={(e) => updateUrlParams({ sortField: e.target.value, page: 1 })}
                    className="px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 select-none">
                        <option value="id">按 ID</option>
                        <option value="createTime">按创建时间</option>
                        <option value="updateTime">按修改时间</option>
                        <option value="name">按名称</option>
                </select>
                {/* 倒序/顺序切换按钮 */}
                <button
                onClick={() => updateUrlParams({ sortOrder: sortOrder === 'DESC' ? 'ASC' : 'DESC', page: 1 })}
                className="flex items-center gap-1.5 px-3 py-2 border border-slate-300 rounded-md text-sm bg-white hover:bg-slate-50 transition-colors select-none"
                title={sortOrder === 'DESC' ? '当前倒序，点击切换正序' : '当前正序，点击切换倒序'}>
                {sortOrder === 'DESC' ? (
                    <ArrowDownWideNarrow className="w-4 h-4" />
                    ) : (
                    <ArrowUpNarrowWide className="w-4 h-4" />
                )}
                {sortOrder === 'DESC' ? '倒序' : '正序'}
                </button>
                <div className='ml-[60%]'>
                    {/* 编辑/保存按钮 */}
                    {!isEditing ? (
                    <Button onClick={() => setIsEditing(true)} className="gap-2">
                    <Edit2 className="w-4 h-4" /> 编辑
                    </Button>
                    ) : (
                    <div className="flex gap-2">
                    <Button variant="outline" 
                            className="border-red-500 text-red-500 hover:bg-red-50 hover:text-red-600" 
                            onClick={() => {setSelectedIds([]);
                                handleBatchDelete(selectedIds)
                            }}>
                    <X className="w-4 h-4" /> 删除
                    </Button>

                    <Button variant="outline" onClick={() => {setIsEditing(false);setSelectedIds([])}} className="gap-2">
                    <X className="w-4 h-4" /> 取消
                    </Button>
                    
                </div>
                )}
                </div>
        </div>
        <div className='grid grid-cols-5 gap-x-20 gap-y-10 p-6'>
        
        {/**新增卡片 */}
        {!isEditing && keyword.trim() == '' && (<Card onClick={() => navigate('/add')}
            className="w-48 h-64 
            p-0 overflow-hidden relative group border-0 
            rounded-lg transition-all duration-300 ease-out 
            hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 
            active:scale-95 active:shadow-md cursor-pointer select-none">
                <div className="w-full h-full 
                flex flex-col items-center 
                justify-center gap-2 text-slate-400 
                transition-transform duration-300 ease-out group-hover:scale-110">
                    <Plus className="w-10 h-10" />
                    <span className="text-sm font-medium">新增动漫</span>
                </div>
        </Card>
        )}
        


        <>
  {displayList.map((anime, index) => (
    <div key={anime.id ?? index} className="relative">
      <AnimeCard
        anime={anime}
        onClick={() => {
          if (isEditing) {
            toggleSelect(anime.id)   // 多选模式下点卡片 = 选中/取消
          } else {
            navigate(`/update/${anime.id}`)
          }
        }}
      />

      {/* 多选模式下，右上角显示勾选框 */}
      {isEditing && (
        <div
          onClick={(e) => {
            e.stopPropagation()
            toggleSelect(anime.id)
          }}
          className={`absolute top-2 right-2 z-20 w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all
            ${selectedIds.includes(anime.id)
              ? 'bg-indigo-600 border-indigo-600 text-white'
              : 'bg-white/80 border-slate-300 hover:border-indigo-400'}`}
        >
          {selectedIds.includes(anime.id) && <Check className="w-4 h-4" />}
        </div>
      )}
    </div>
  ))}
</>
            
        </div>

        {keyword.trim() !== '' && displayList.length === 0 && (
        <p className="text-slate-500 mt-6">没有找到匹配的动漫</p>
        )}
        {/* ======= 分页组件 ======= */}
        {totalPages > 1 && (
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                {/* 分页主体 */}
                <Pagination>
                    <PaginationContent>
                            {/* 上一页 */}
                            <PaginationItem>
                                <PaginationPrevious
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        if (currentPage > 1) updateUrlParams({ page: currentPage - 1 });
                                    }}
                                    className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}/>
                            </PaginationItem>

                        {/* 渲染计算好的页码 */}
                        {getPageNumbers().map((page, index) => {
                            // 如果是省略号
                            if (page === '...') {
                                return (
                                    <PaginationItem key={`ellipsis-${index}`}>
                                        <PaginationEllipsis />
                                    </PaginationItem>
                                );
                            }

                            // 如果是普通页码
                            return (
                                <PaginationItem key={page}>
                                    <PaginationLink
                                        href="#"
                                        isActive={currentPage === page}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            updateUrlParams({ page: page });
                                        }}
                                        className="cursor-pointer"
                                    >
                                    {page}
                                    </PaginationLink>
                                </PaginationItem>
                            );
                        })}

                        {/* 下一页 */}
                        <PaginationItem>
                            <PaginationNext
                                href="#"
                                onClick={(e) => {
                                     e.preventDefault();
                                     if (currentPage < totalPages) updateUrlParams({ page: currentPage + 1 });
                                }}
                                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                            />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>

        {/* ======= 跳转输入框 ======= */}
        <div className="flex items-center gap-5 text-sm text-slate-600 ml-4">
        <span>跳至</span>
        <input
            type="number"
            min="1"
            max={totalPages}
            value={jumpPage}
            onChange={(e) => setJumpPage(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const targetPage = parseInt(jumpPage, 10);
                    if (targetPage >= 1 && targetPage <= totalPages) {
                    setCurrentPage(targetPage);
                    setJumpPage(''); // 跳转后清空输入框
                    } else {
                    // 输入越界则重置回当前页
                    setJumpPage('');
                    }
                }
            }}
        className="w-14 px-2 py-1.5 border border-slate-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
      <span>页</span>
    </div>
    
  </div>
 )}
     </div>
   );
}