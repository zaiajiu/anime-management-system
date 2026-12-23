package com.zero.bookSystem.controller;

import com.zero.bookSystem.common.Result;
import com.zero.bookSystem.entity.Animes;
import com.zero.bookSystem.service.PublicAnimeService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/api/animePublic")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class PublicAnimeController {
    @Autowired
    private PublicAnimeService publicAnimeService;
    @GetMapping("/list")
    public Result<List<Animes>> PublicList(HttpServletRequest request,
                                     @RequestParam(defaultValue = "1") int page,
                                     @RequestParam(defaultValue = "10") int size,
                                     @RequestParam(defaultValue = "id") String sortField,
                                     @RequestParam(defaultValue = "DESC") String sortOrder) {
        int offset=(page-1)*size;
        List<Animes> data = publicAnimeService.findPublicAnimeAll(offset,size,sortField,sortOrder);
        if (!data.isEmpty()){
            System.out.println("*PublicAnimeController:成功获取第"+page+"页公共动漫列表");
        }
        return Result.ok(data);
    }
    @GetMapping("/ByName")
    public Result<List<Animes>> PublicListByName(HttpServletRequest request,
                                                 String animeName,
                                                 @RequestParam(defaultValue = "1") int page,
                                                 @RequestParam(defaultValue = "10") int size,
                                                 @RequestParam(defaultValue = "id") String sortField,
                                                 @RequestParam(defaultValue = "DESC") String sortOrder){
        int offset=(page-1)*size;

        List<Animes> data =publicAnimeService.findPublicAnimeByName(animeName,offset,size,sortField,sortOrder);
        if (!data.isEmpty()){
            System.out.println("*PublicAnimeController:成功获取公共动漫:"+animeName+" 的搜索结果");
        }
        return Result.ok(data);
    }
    @GetMapping("/{id:[0-9]+}")
    public Result<Animes> findAnimeById(@PathVariable Integer id) {
        Animes anime = publicAnimeService.findAnimeById(id);
        if (anime == null) {
            return Result.fail("动漫不存在");
        }
        System.out.println("*PublicAnimeController:成功获取id为："+id+" 的公共动漫");
        return Result.ok(anime);
    }
    @GetMapping("/count")
    public Result<Integer> count(HttpServletRequest request) {
        int publicCount = publicAnimeService.count();
        System.out.println("*PublicAnimeController:成功获取公共动漫数量："+publicCount);
        return Result.ok(publicCount);
    }
    @GetMapping("/name/count")
    public Result<Integer> countByName(@RequestParam String animeName, HttpServletRequest request) {
        int total = publicAnimeService.countByName(animeName);
        System.out.println("*PublicAnimeController:成功获取名为："+animeName+" 公共动漫数量："+total);
        return Result.ok(total);
    }
}
