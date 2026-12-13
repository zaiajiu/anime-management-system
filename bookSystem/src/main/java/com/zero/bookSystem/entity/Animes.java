package com.zero.bookSystem.entity;

import java.math.BigDecimal;
//一，
//Anime类为此书影系统的动漫板块的实体类，分别包含了
//动漫的创建时间createTime
//动漫的最近修改时间updataTime
//存储动漫的身份码id
//动漫封面的路劲imagePath
//动漫的名称animeName
//对动漫的介绍animeIntrodu
//用户对动漫的观后感animeComment
//userId:为了在多个用户同时调用数据库时不错乱，后续前端的任何操作都需要此id
//二，
//以上是初步的基本属性，未来可能还需优化
//1.将“修改时间”修改为容器，记录用户所有的修改时间
//2.对用户修改前的内容进行备份
//3，追加动漫详情页内的动漫剧照，或是用户自己喜欢的图片壁纸
//4.详情页更加细化，将简介内容分为作品发布时间，主要角色，声优，导演，原作以衍生作。。。
//6.追加页面布局模板自定义功能
//7.追加用户创作模块，用于保存用户的同人创作等
//后续如有追加内容务必记住“不得干涉用户的记录，若有公告，广告等不得出现在主要页面，更不许出现在记录作品的页面”
public class Animes {
    private String createTime;
    public  String getCreateTime() {return createTime;}
    public void setCreateTime(String createTime){this.createTime=createTime;}

    private String updateTime;
    public  String getUpdateTime() {return updateTime;}
    public void setUpdateTime(String updateTime){this.updateTime=updateTime;}

    private Integer id;
    public Integer getId() {
        return id;
    }
    public void setId(Integer id) {
        this.id = id;
    }
    //图片路径
    private String imagePath;
    public String getImagePath() {
        return imagePath;
    }
    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
    }
    //动漫名称
    private String animeName;
    public String getAnimeName() {
        return animeName;
    }
    public void setAnimeName(String animeName) {
        this.animeName = animeName;
    }
    //动漫名称拼音（大写首字母）
    private String pinyinName;
    public String getPinyinName() { return pinyinName; }
    public void setPinyinName(String pinyinName) { this.pinyinName = pinyinName; }
//动漫的简介属性
    private String animeIntroduction;
    public String getAnimeIntroduction() {
        return animeIntroduction;
    }
    public void setAnimeIntroduction(String animeIntroduction) {
        this.animeIntroduction = animeIntroduction;
    }
//动漫的读后感
    private String animeComment;
    public String getAnimeComment() {
        return animeComment;
    }
    public void setAnimeComment(String animeComment) {
        this.animeComment = animeComment;
    }
//用于数据库区分不同用户，后续前端传值必须带上，否则无效
    private Integer userId;
    public Integer getUserId() {
        return userId;
    }
    public void setUserId(Integer userId) {
        this.userId = userId;
    }
    //数据来源
    private String dataSource;
    public String getDataSource() {
        return dataSource;
    }
    public void setDataSource(String dataSource) {
        this.dataSource = dataSource;
    }
    //来源id（tenrai）
    private String externalId;
    public String getExternalId() {
        return externalId;
    }
    public void setExternalId(String externalId) {
        this.externalId = externalId;
    }
    //动漫类型
    private String animeType;
    public String getAnimeType() {
        return animeType;
    }
    public void setAnimeType(String animeType) {
        this.animeType = animeType;
    }
    //总集数
    private int episodes;
    public int getEpisodes() {
        return episodes;
    }
    public void setEpisodes(int episodes) {
        this.episodes = episodes;
    }
    //最早播放时间
    private String airedDate;
    public String getAiredDate() {
        return airedDate;
    }
    public void setAiredDate(String airedDate) {
        this.airedDate = airedDate;
    }
    //制作公司
    private String studios;
    public String getStudios() {
        return studios;
    }
    public void setStudios(String studios) {
        this.studios = studios;
    }
    //标签
    private String tags;
    public String getTags() {
        return tags;
    }
    public void setTags(String tags) {
        this.tags = tags;
    }
    //数据收集者
    private String createdBy;
    public String getCreatedBy() {
        return createdBy;
    }
    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }
    //年龄分级
    private String rating;
    public String getRating() {
        return rating;
    }
    public void setRating(String rating) {
        this.rating = rating;
    }
    //原作来源
    private String  originalSource;
    public String getOriginalSource() {
        return originalSource;
    }
    public void setOriginalSource(String originalSource) {
        this.originalSource = originalSource;
    }
    //原名
    private String nameOriginal;
    public String getNameOriginal() {
        return nameOriginal;
    }
    public void setNameOriginal(String nameOriginal) {
        this.nameOriginal = nameOriginal;
    }
    //评分
    private BigDecimal score;
    public BigDecimal getScore() {
        return score;
    }
    public void setScore(BigDecimal score) {
        this.score = score;
    }
    //评分人数
    private int ratingCount;
    public int getRatingCount() {
        return ratingCount;
    }
    public void setRatingCount(int ratingCount) {
        this.ratingCount = ratingCount;
    }
    //连载状态
    private String status;
    public String getStatus() {
        return status;
    }
    public void setStatus(String status) {
        this.status = status;
    }


//有参构造
    public void Animes(){}
    public void Animes(Integer id,String imagePath, String animeName, String animeIntroduction, String animeComment,Integer userId,
                       String dataSource,String externalId,String animeType,int episodes,String airedDate,String studios,String tags,String createdBy,String rating,String originalSource,
                       String nameOriginal,BigDecimal score,int ratingCount,String status) {
        this.id = id;
        this.imagePath = imagePath;
        this.animeName = animeName;
        this.animeIntroduction = animeIntroduction;
        this.animeComment = animeComment;
        this.userId = userId;

        this.dataSource = dataSource;//数据来源
        this.externalId = externalId;//来源id
        this.animeType = animeType;//类型
        this.episodes = episodes;//总集数
        this.airedDate = airedDate;//最早播出时间
        this.studios = studios;//制作公司
        this.tags = tags;//标签
        this.createdBy = createdBy;//数据收集人员
        this.rating = rating;//年龄分级
        this.originalSource = originalSource;//原作来源

        this.nameOriginal=nameOriginal;//原名
        this.score = score;//评分
        this.ratingCount = ratingCount;//评分人数
        this.status = status;//连载状态
    }
    //注解，用于控制台输出可供观看的内容
    @Override
    public String toString()
    {
        return "Anime{"
                + "/id="+id
                +"/imagePath="+imagePath
                +"/animeName="+animeName
                +"/animeIntroduction="+animeIntroduction
                +"/animeComment="+animeComment
                +"/userId="+userId
                +"/create_time="+createTime
                +"/update_time="+updateTime
                +"/dataSource"+dataSource
                +"/externalId="+externalId
                +"/animeType="+animeType
                +"/episodes="+episodes
                +"/airedDate="+airedDate
                +"/studios="+studios
                +"/tags="+tags
                + "/createdBy="+createdBy
                +"/rating="+rating
                +"/nameOriginal="+nameOriginal
        +"}";
    }
}
