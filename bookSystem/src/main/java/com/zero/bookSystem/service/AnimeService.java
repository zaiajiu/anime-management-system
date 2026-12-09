package com.zero.bookSystem.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.zero.bookSystem.controller.AnimeController;
import com.zero.bookSystem.dao.AnimeDao;
import com.zero.bookSystem.entity.Animes;
import com.zero.bookSystem.utils.RedisKeys;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.zero.bookSystem.utils.PinyinUtils;
import com.zero.bookSystem.utils.RedisUtils;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;


@Service
public class AnimeService {
    @Autowired
    private FileStorageService fileStorageService;
    @Autowired
    private RedisUtils redisUtils;
    @Autowired
    private RedisKeys redisKeys;
    private static final Logger logger = LoggerFactory.getLogger(AnimeController.class);
    public List<Animes> listAll(Integer userId,int offset,int size,String sortField,String sortOrder) {
        String key = redisKeys.getListKey(userId,offset,size,sortField,sortOrder);
        List<Animes> listAllRedis = new ArrayList<>();
        listAllRedis = redisUtils.get(key,new TypeReference<List<Animes>>(){});
        if(listAllRedis==null){
            listAllRedis = AnimeDao.findAnimeAll(userId,offset,size,sortField,sortOrder);
            redisUtils.set(key,listAllRedis,60+ ThreadLocalRandom.current().nextInt(30));
//            System.out.println("数据库查询，数量："+listAllRedis.size());
            return listAllRedis;
        }
//        System.out.println("缓存查询，数量："+listAllRedis.size());
        Long time = redisUtils.getExpire(key);
//        System.out.println("animelist存活时间："+time);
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
    String key = redisKeys.getTowIdKey(id,userId);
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
        String key = redisKeys.getByNameKey(animeName,userId,offset,size,sortField,sortOrder);
        List<Animes> listByAnimes = redisUtils.get(key,new TypeReference<List<Animes>>(){});
        if (listByAnimes == null){
            listByAnimes=AnimeDao.findAnimesName(animeName.trim(),userId,offset,size,sortField,sortOrder);
            redisUtils.set(key,listByAnimes,1800+ ThreadLocalRandom.current().nextInt(30));
            return listByAnimes;
        }
        return listByAnimes;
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
        String key = redisKeys.getTowIdKey(anime.getId(),userId);
        if (anime.getId() == null) return "缺少动漫 id";
        if (anime.getAnimeName() == null || anime.getAnimeName().trim().isEmpty())
            return "动漫名称不能为空";
        if (anime.getAnimeName() != null) {
            String pinyin = PinyinUtils.getFirstLetters(anime.getAnimeName());
            anime.setPinyinName(pinyin);
        }
        if(AnimeDao.updateAnime(anime,userId)){
            redisUtils.del(key);
            return null;
        }
        else return "修改失败，请稍后重试";
    }


    /**
     * 批量删除
     * @return null 表示成功；非 null 是错误原因
     */
    @Transactional(rollbackFor = Exception.class)
    public List<String> deleteBatch(java.util.List<Integer> ids,Integer userId) {
        //先查出所有需要删除的磁盘文件路径（只查属于自己的）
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
        //  删数据库
        int rows = AnimeDao.deleteAnimeBatch(ids, userId);
        if (rows <= 0) {
            return null;
        }
        for (int i =0; i < animesToDelete.size(); i++) {
            String key = "id_"+animesToDelete.get(i).getId()+":userId_"+userId;
            redisUtils.del(key);
        }

        if (ids == null || ids.isEmpty()) {
            return null;
        }

        return imagePathsToDelete;
    }
    public void deleteDisk(List<String> imagePathsToDelete) {
        for (int i = 0; i < imagePathsToDelete.size(); i++) {
            try{
                System.out.println("准备删磁盘："+imagePathsToDelete.get(i));
                fileStorageService.deleteFile(imagePathsToDelete.get(i));
            }catch (Exception e){
                System.out.println("磁盘删除失败："+e);
            }

        }
    }

}