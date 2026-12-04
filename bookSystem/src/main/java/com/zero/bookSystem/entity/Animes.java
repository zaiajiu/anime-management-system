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
    private String source;
    public String getSource() {
        return source;
    }
    public void setSource(String source) {
        this.source = source;
    }
    //来源id（tenrai）
    private String external_id;
    public String getExternal_id() {
        return external_id;
    }
    public void setExternal_id(String external_id) {
        this.external_id = external_id;
    }
    //动漫类型
    private String anime_type;
    public String getAnime_type() {
        return anime_type;
    }
    public void setAnime_type(String anime_type) {
        this.anime_type = anime_type;
    }
    //总集数
    private int episodes;
    public int getEpisodes() {
        return episodes;
    }
    public void setEpisodes(int episodes) {
        this.episodes = episodes;
    }
    //
    private String aired_date;
    public String getAired_date() {
        return aired_date;
    }
    public void setAired_date(String aired_date) {
        this.aired_date = aired_date;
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
    private String created_by;
    public String getCreated_by() {
        return created_by;
    }
    public void setCreated_by(String created_by) {
        this.created_by = created_by;
    }
    //年龄分级
    private String rating;
    public String getRating() {
        return rating;
    }
    public void setRating(String rating) {
        this.rating = rating;
    }
    private BigDecimal price;
    public BigDecimal getPrice() {
        return price;
    }
    //原作来源
    private String anime_source;
    public String getAnime_source() {
        return anime_source;
    }
    public void setAnime_source(String anime_source) {
        this.anime_source = anime_source;
    }

//有参构造
    public void Animes(){}
    public void Animes(Integer id,String imagePath, String animeName, String animeIntroduction, String animeComment,Integer userId,
                       String source,String external_id,String anime_type,int episodes,String aired_date,String studios,String tags,String created_by,String rating,String anime_source) {
        this.id = id;
        this.imagePath = imagePath;
        this.animeName = animeName;
        this.animeIntroduction = animeIntroduction;
        this.animeComment = animeComment;
        this.userId = userId;
        this.source = source;
        this.external_id = external_id;
        this.anime_type = anime_type;
        this.episodes = episodes;
        this.aired_date = aired_date;
        this.studios = studios;
        this.tags = tags;
        this.created_by = created_by;
        this.rating = rating;
        this.anime_source = anime_source;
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
                +"/source"+source
                +"/external_id="+external_id
                +"/anime_type="+anime_type
                +"/episodes="+episodes
                +"/aired_date="+aired_date
                +"/studios="+studios
                +"/tags="+tags
                + "/created_by="+created_by
                +"/rating="+rating
                +"/anime_source="+anime_source
        +"}";
    }
}
