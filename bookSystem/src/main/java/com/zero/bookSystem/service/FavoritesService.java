package com.zero.bookSystem.service;

import com.zero.bookSystem.dao.FavoritesDao;
import org.springframework.stereotype.Service;

@Service
public class FavoritesService {
    public boolean select(String id,String userId) {
        if ("".equals(id) || null == userId) {
            return false;
        }
        if (FavoritesDao.slect(id,userId)) {
            return true;
        }
        return false;
    }
    public boolean delete(String id,String userId) {
        if ("".equals(id) || null == userId) {
            return false;
        }
        int i=FavoritesDao.delete(id,userId);
        if(i>0){
            return true;
        }
        return false;
    }
    public boolean insert(String id,String userId) {
        if ("".equals(id) || null == userId) {
            return false;
        }
        int i=FavoritesDao.insert(id,userId);
        if(i>0){
            return true;
        }
        return false;
    }
}
