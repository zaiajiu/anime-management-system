package com.zero.bookSystem.dao;
import org.springframework.stereotype.Repository;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

import com.zero.bookSystem.config.DBCconfig;
@Repository
public class FavoritesDao {
    //查看，给判断收藏状态用
    public static boolean slect(String id,String user_id){
        String sql="SELECT * FROM favorites WHERE anime_id = ?  AND user_id = ?";
        try(Connection conn = DBCconfig.getConnection();
            PreparedStatement pstmt = conn.prepareStatement(sql);
        ) {
            pstmt.setString(1,id);
            pstmt.setString(2,user_id);
            try (ResultSet rs = pstmt.executeQuery()) { return rs.next(); }
        }catch (Exception e){
            e.printStackTrace();
        }
        return false;
    }
    public static int insert(String id,String userId){
        String sql="INSERT INTO favorites(anime_id,user_id) VALUES (?,?)";
        try(Connection conn = DBCconfig.getConnection();
            PreparedStatement pstmt = conn.prepareStatement(sql);
        ) {
            pstmt.setString(1,id);
            pstmt.setString(2,userId);
            int rows = pstmt.executeUpdate();
            return rows;
        }catch (Exception e){
            e.printStackTrace();
        }
        return 0;
    }
    public static int delete(String id,String userId){
        String sql="DELETE FROM favorites WHERE anime_id = ?  AND user_id = ?";
        try(Connection conn = DBCconfig.getConnection();
            PreparedStatement pstmt = conn.prepareStatement(sql);
        ) {
            pstmt.setString(1,id);
            pstmt.setString(2,userId);
            int rows = pstmt.executeUpdate();
            return rows;
        }catch (Exception e){
            e.printStackTrace();
        }
        return 0;

    }
}
