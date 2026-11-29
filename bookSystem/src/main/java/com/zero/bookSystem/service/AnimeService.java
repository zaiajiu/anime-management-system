package com.zero.bookSystem.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.zero.bookSystem.controller.AnimeController;
import com.zero.bookSystem.dao.AnimeDao;
import com.zero.bookSystem.entity.Animes;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.zero.bookSystem.utils.PinyinUtils;
import com.zero.bookSystem.utils.RedisUtils;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;


@Service
public class AnimeService {
    @Autowired
    private FileStorageService fileStorageService;
    @Autowired
    private RedisUtils redisUtils;
    private static final Logger logger = LoggerFactory.getLogger(AnimeController.class);
    public List<Animes> listAll(Integer userId,int offset,int size,String sortField,String sortOrder) {
        String key = "userId_"+userId+":offset_"+offset+":size_"+size+":sortField_"+sortField+":sortOrder_"+sortOrder;
        List<Animes> listAllRedis = new ArrayList<>();
        listAllRedis = redisUtils.get(key,new TypeReference<List<Animes>>(){});
        if(listAllRedis==null){
            listAllRedis = AnimeDao.findAnimeAll(userId,offset,size,sortField,sortOrder);
            redisUtils.set(key,listAllRedis,300+ ThreadLocalRandom.current().nextInt(60));
            System.out.println("数据库查询，数量："+listAllRedis.size());
            return listAllRedis;
        }
        System.out.println("缓存查询，数量："+listAllRedis.size());
        Long time = redisUtils.getExpire(key);
        System.out.println("animelist存活时间："+time);
        return listAllRedis;
    }


    public int count(Integer userId) {
        int count=AnimeDao.count(userId);
        System.out.println("用户："+userId+"获取动漫总数: "+count);
        return count;
    }
    public int countByName(String animeName,Integer userId) {
        return AnimeDao.countByName(animeName,userId);
    }

    /** ★ 按 id 查单条 */
    public Animes getById(Integer id, Integer userId) {
    String key = "id_"+id+":userId_"+userId;
     Animes anime = redisUtils.get(key, new TypeReference<Animes>() {});
    if(anime==null){
        anime = AnimeDao.findAnimesId(id,userId);
        redisUtils.set(key,anime,1800+ ThreadLocalRandom.current().nextInt(60));
        return anime;
    }
        System.out.println("缓存查询："+anime);
        long time = redisUtils.getExpire(key);
        System.out.println("anime存活时间："+time);
        return anime;
    }
    //
    public List<Animes> getByIds(java.util.List<Integer> ids,Integer userId) {
        if (ids == null) return null;
        if (userId == null) return null;
        return  AnimeDao.findAnimeIds(ids,userId);
    }

    public List<Animes>  getByName(String animeName, Integer userId,Integer offset,Integer size,String sortField,String sortOrder) {
        if (animeName == null || animeName.trim().isEmpty()) return null;
        return AnimeDao.findAnimesName(animeName.trim(),userId,offset,size,sortField,sortOrder);
    }
    public String add(Animes anime) {
        if (anime.getAnimeName() == null || anime.getAnimeName().trim().isEmpty())
            return "动漫名称不能为空";
        if (anime.getUserId() == null)
            return "缺少用户信息";

        // 自动把中文转成拼音首字母并塞进去
        if (anime.getAnimeName() != null) {
            String pinyin = PinyinUtils.getFirstLetters(anime.getAnimeName());
            anime.setPinyinName(pinyin);
        }
        return AnimeDao.add(anime) ? null : "新增失败，请稍后重试";

    }

    public String update(Animes anime, Integer userId) {
        if (anime.getId() == null) return "缺少动漫 id";
        if (anime.getAnimeName() == null || anime.getAnimeName().trim().isEmpty())
            return "动漫名称不能为空";
        if (anime.getAnimeName() != null) {
            String pinyin = PinyinUtils.getFirstLetters(anime.getAnimeName());
            anime.setPinyinName(pinyin);
        }
        return AnimeDao.updateAnime(anime,userId) ? null : "修改失败，请稍后重试";
    }


    /**
     * 批量删除
     * @return null 表示成功；非 null 是错误原因
     */
    public String deleteBatch(java.util.List<Integer> ids,Integer userId) {
        // 3. 先查出所有需要删除的磁盘文件路径（只查属于自己的）
        List<String> imagePathsToDelete = new ArrayList<>();
        List<Animes> animesToDelete = new ArrayList<>();
        animesToDelete=this.getByIds(ids,userId);

        for (int i = 0; i < animesToDelete.size(); i++) {
            String path = animesToDelete.get(i).getImagePath();
            if (path != null) {
                imagePathsToDelete.add(path);
            }
        }
        System.out.println("删磁盘路径："+imagePathsToDelete);
        // 4. 删数据库
        int rows = AnimeDao.deleteAnimeBatch(ids, userId);
        if (rows <= 0) {
            return "err";
        }

        // 5. 删磁盘文件（只有数据库删成功了，才去删文件）
        for (int i = 0; i < imagePathsToDelete.size(); i++) {
            try{
                System.out.println("准备删磁盘："+imagePathsToDelete.get(i));
                fileStorageService.deleteFile(imagePathsToDelete.get(i));
            }catch (Exception e){
                System.out.println(e);
            }

        }

        if (ids == null || ids.isEmpty()) {
            return "没有选择要删除的动漫";
        }

        return "删除失败，可能这些动漫已被删除";
    }

}