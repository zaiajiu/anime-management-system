package com.zero.bookSystem.dao;

import com.zero.bookSystem.config.DBCconfig;
import com.zero.bookSystem.entity.Animes;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class PublicAnimeDao {
    public  static List<Animes> findPublicAnimeAll(int offset, int size, String sortField, String sortOrder){
        String dbColumn = "id";
        if ("name".equalsIgnoreCase(sortField)) {
            dbColumn = "pinyin_name";
        }
        if ("createTime".equalsIgnoreCase(sortOrder)) {
            dbColumn = "create_time";
        }
        if ("updateTime".equalsIgnoreCase(sortField)) {
            dbColumn = "update_time";
        }
        String order = "DESC";
        if ("ASC".equalsIgnoreCase(sortOrder)) {
            order = "ASC";
        }
        List<Animes> AnimesListAll=new ArrayList<Animes>();
        String sql="SELECT * FROM anime_public ORDER BY "+dbColumn+" "+order+" LIMIT ?, ?";
        try(Connection conn = DBCconfig.getConnection();
            PreparedStatement pstmt = conn.prepareStatement(sql);) {
            pstmt.setInt(1, offset);
            pstmt.setInt(2, size);
            try(ResultSet rs=pstmt.executeQuery()) {
                while (rs.next()) {
                    Animes z = new Animes();
                    z.setId(rs.getInt("id"));
                    z.setImagePath(rs.getString("image_path"));
                    z.setAnimeName(rs.getString("anime_name"));
                    z.setUserId(rs.getInt("user_id"));
                    z.setAnimeIntroduction(rs.getString("anime_introduction"));
                    z.setAnimeComment(rs.getString("anime_comment"));
                    z.setCreateTime(rs.getString("create_time"));
                    z.setUpdateTime(rs.getString("update_time"));
                    AnimesListAll.add(z);
                }
            }
        }catch (Exception e){
            e.printStackTrace();
        }
        return AnimesListAll;
    }
    public  static List<Animes> findPublicAnimeByName(String animeName,int offset, int size, String sortField, String sortOrder){
        String dbColumn = "id";
        if ("name".equalsIgnoreCase(sortField)) {
            dbColumn = "pinyin_name";
        }
        if ("createTime".equalsIgnoreCase(sortOrder)) {
            dbColumn = "create_time";
        }
        if ("updateTime".equalsIgnoreCase(sortField)) {
            dbColumn = "update_time";
        }
        String order = "DESC";
        if ("ASC".equalsIgnoreCase(sortOrder)) {
            order = "ASC";
        }
        List<Animes> AnimesListByName=new ArrayList<Animes>();
        String sql = "SELECT * FROM anime_public WHERE anime_name LIKE ? ORDER BY "+dbColumn+" "+order+" LIMIT ?, ?";
        try(Connection conn = DBCconfig.getConnection();
            PreparedStatement pstmt = conn.prepareStatement(sql);) {
            pstmt.setString(1, "%"+animeName+"%");
            pstmt.setInt(2, offset);
            pstmt.setInt(3, size);
            try(ResultSet rs=pstmt.executeQuery()) {
                while (rs.next()) {
                    Animes z = new Animes();
                    z.setId(rs.getInt("id"));
                    z.setImagePath(rs.getString("image_path"));
                    z.setAnimeName(rs.getString("anime_name"));
                    z.setUserId(rs.getInt("user_id"));
                    z.setAnimeIntroduction(rs.getString("anime_introduction"));
                    z.setAnimeComment(rs.getString("anime_comment"));
                    z.setCreateTime(rs.getString("create_time"));
                    z.setUpdateTime(rs.getString("update_time"));
                    z.setSource(rs.getString("source"));
                    z.setExternal_id(rs.getString("external_id"));
                    z.setAnime_type(rs.getString("anime_type"));
                    z.setEpisodes(rs.getInt("episodes"));
                    z.setAired_date(rs.getString("aired_date"));
                    z.setStudios(rs.getString("studios"));
                    z.setTags(rs.getString("tags"));
                    z.setRating(rs.getString("rating"));
                    z.setAnime_source(rs.getString("anime_source"));
                    AnimesListByName.add(z);
                }
            }
        }catch (Exception e){
            e.printStackTrace();
        }
        return AnimesListByName;
    }
    public static Animes findAnimesById(Integer id)
    {
        Animes animes=new Animes();

        String sql = "SELECT * FROM anime WHERE id LIKE ?";
        try(Connection conn = DBCconfig.getConnection();
            PreparedStatement pstmt = conn.prepareStatement(sql);)
        {
            pstmt.setInt(1, id);
            try(ResultSet rs=pstmt.executeQuery();)
            {
                while(rs.next())
                {
                    Animes z=new Animes();
                    z.setId(rs.getInt("id"));
                    z.setImagePath(rs.getString("image_path"));
                    z.setAnimeName(rs.getString("anime_name"));
                    z.setUserId(rs.getInt("user_id"));
                    z.setAnimeIntroduction(rs.getString("anime_introduction"));
                    z.setAnimeComment(rs.getString("anime_comment"));
                    z.setCreateTime(rs.getString("create_time"));
                    z.setUpdateTime(rs.getString("update_time"));
                    z.setSource(rs.getString("source"));
                    z.setExternal_id(rs.getString("external_id"));
                    z.setAnime_type(rs.getString("anime_type"));
                    z.setEpisodes(rs.getInt("episodes"));
                    z.setAired_date(rs.getString("aired_date"));
                    z.setStudios(rs.getString("studios"));
                    z.setTags(rs.getString("tags"));
                    z.setRating(rs.getString("rating"));
                    z.setAnime_source(rs.getString("anime_source"));
                    animes=z;
                }
            }
        }catch (SQLException e) {
            System.out.println("查询失败！" + e.getMessage());
            e.printStackTrace();
        }
        return animes;
    }
}
