package com.zero.bookSystem.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.zero.bookSystem.dao.AnimeDao;
import com.zero.bookSystem.dao.PublicAnimeDao;
import com.zero.bookSystem.entity.Animes;
import com.zero.bookSystem.utils.RedisKeys;
import com.zero.bookSystem.utils.RedisUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;
@Service
public class PublicAnimeService {
    @Autowired
    private RedisUtils redisUtils;
    @Autowired
    private RedisKeys redisKeys;
    public List<Animes> findPublicAnimeAll(int offset,int size,String sortField,String sortOrder){
        String key = redisKeys.getListPublicKey(offset,size,sortField,sortOrder);
        List<Animes> listAllRedis = new ArrayList<>();
        listAllRedis = redisUtils.get(key,new TypeReference<List<Animes>>(){});
        if(listAllRedis==null){
            listAllRedis = PublicAnimeDao.findPublicAnimeAll(offset,size,sortField,sortOrder);
            redisUtils.set(key,listAllRedis,60+ ThreadLocalRandom.current().nextInt(30));
            System.out.println("数据库查询，数量："+listAllRedis.size());
            return listAllRedis;
        }
        System.out.println("缓存查询，数量："+listAllRedis.size());
        Long time = redisUtils.getExpire(key);
        System.out.println("animelist存活时间："+time);
        return listAllRedis;
    }
    public List<Animes> findPublicAnimeByName(String animeName,int offset,int size,String sortField,String sortOrder){
        String key = redisKeys.getListByNamePublicKey(animeName,offset,size,sortField,sortOrder);
        List<Animes> listByNameRedis = new ArrayList<>();
        listByNameRedis = redisUtils.get(key,new TypeReference<List<Animes>>(){});
        if(listByNameRedis==null){
            listByNameRedis = PublicAnimeDao.findPublicAnimeByName(animeName,offset,size,sortField,sortOrder);
            redisUtils.set(key,listByNameRedis,60+ ThreadLocalRandom.current().nextInt(30));
            System.out.println("数据库查询，数量："+listByNameRedis.size());
            return listByNameRedis;
        }
        System.out.println("缓存查询，数量："+listByNameRedis.size());
        Long time = redisUtils.getExpire(key);
        System.out.println("animelist存活时间："+time);
        return listByNameRedis;
    }
    public Animes findAnimeById(int animeId){
        String key =redisKeys.getIdKey(animeId);
        Animes anime=new Animes();
        anime = redisUtils.get(key,new TypeReference<Animes>() {});
        if(anime==null){
            anime = PublicAnimeDao.findAnimesById(animeId);
            System.out.println("数据库查询");
            redisUtils.set(key,anime,60+ ThreadLocalRandom.current().nextInt(30));
            return  anime;
        }
        else {
            System.out.println("缓存查询");
            Long time = redisUtils.getExpire(key);
            System.out.println("animelist存活时间："+time);
            return  anime;
        }
    }
    public int count() {
        int count=PublicAnimeDao.count();
        System.out.println("获取公共动漫总数: "+count);
        return count;
    }
    public int countByName(String animeName) {
        return PublicAnimeDao.countByName(animeName);
    }
}
