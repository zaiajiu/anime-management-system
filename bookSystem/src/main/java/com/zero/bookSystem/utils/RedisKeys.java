package com.zero.bookSystem.utils;

import org.springframework.stereotype.Component;

@Component
public class RedisKeys {
    public static final String DETAIL = "anime:detail";
    public static final String LIST = "anime:list";
    public static final String BYNAME = "anime:byName";
    public static final String LIST_PUBLIC = "anime:listPublic";
    public static final String LIST_PUBLIC_BY_NAME = "anime:listPublicByName";
    public static final String PUBLIC_BY_ID = "anime:PublicById";
    public String getTowIdKey(int id, int userId) {
        return DETAIL + ":" + "id_"+id+":userId_"+userId;
    }
    public String getIdKey(int id) {return PUBLIC_BY_ID + ":" + "id_"+id;}
    public String getListKey(Integer userId,int offset,int size,String sortField,String sortOrder) {
        return LIST + ":" + "userId_"+userId+":offset_"+offset+":size_"+size+":sortField_"+sortField+":sortOrder_"+sortOrder;
    }
    public String getByNameKey(String animeName, Integer userId,Integer offset,Integer size,String sortField,String sortOrder) {
        return BYNAME + ":"+"animeName_"+animeName+"userId_"+userId+":offset_"+offset+":size_"+size+":sortField_"+sortField+":sortOrder_"+sortOrder;
    }
    public String getListPublicKey(Integer offset,Integer size,String sortField,String sortOrder) {
        return LIST_PUBLIC + ":" + "offset_"+offset+":size_"+size+":sortField_"+sortField+":sortOrder_"+sortOrder;
    }
    public String getListByNamePublicKey(String animeName,Integer offset,Integer size,String sortField,String sortOrder) {
        return LIST_PUBLIC_BY_NAME + ":" +"animeName_"+animeName + ":offset_"+offset+":size_"+size+":sortField_"+sortField+":sortOrder_"+sortOrder;
    }
}
