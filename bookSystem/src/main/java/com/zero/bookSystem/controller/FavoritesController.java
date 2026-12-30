package com.zero.bookSystem.controller;


import com.zero.bookSystem.common.Result;
import com.zero.bookSystem.service.AnimeService;
import com.zero.bookSystem.service.FavoritesService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/favorites")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class FavoritesController {
    @Autowired
    private FavoritesService favoritesService;
    @GetMapping("/select")
    public Result<String> select(HttpServletRequest request,
                                 @PathVariable Integer id) {
        Integer userId = (Integer) request.getSession().getAttribute("userId");
        if(!favoritesService.select(id.toString(),userId.toString())){
            return Result.fail("修改失败");
        }
        return Result.ok("修改成功");

    }
    public Result<String> delete(HttpServletRequest request,Integer id) {
        Integer userId = (Integer) request.getSession().getAttribute("userId");
        if(!favoritesService.delete(id.toString(),userId.toString())){
            return Result.fail("删除失败");
        }
        return Result.ok("删除成功");
    }
    public Result<String> insert(HttpServletRequest request,Integer id) {
        Integer userId = (Integer) request.getSession().getAttribute("userId");
        if(!favoritesService.insert(id.toString(),userId.toString())){
            return Result.fail("收藏失败");
        }
        return Result.ok("收藏成功");
    }
}
