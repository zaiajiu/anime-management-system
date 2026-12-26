
const BASE_URL = 'http://localhost:8080/api/animePublic';
import { clearAuth } from '@/utils/auth'; 

function checkResponseStatus(response) {
  if (response.ok === false) {
    // ★ 如果后端返回 401，说明没登录或 Session 过期了
    if (response.status === 401) {
      console.log('animeApi', '未登录或登录已过期，清空本地信息');
      clearAuth(); // 清空本地假 Token 和角色
      window.location.href = '/login'; // 强制跳回登录页
      throw new Error('登录已过期，请重新登录');
    }
    
    console.log('animeApi', 'HTTP 状态异常', { status: response.status });
    throw new Error('网络错误：' + response.status);
  }
  return response;
}

function checkLoginStatus(json) {
  if (json.success === false && json.message === '未登录') {
    console.log('animeApi', '未登录，跳转登录页');
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    window.location.href = '/login';
  }
  return json;
}
//获取公共动漫列表
export function fetchPublicAnimeList(page,sortField,sortOrder) {
  var currentPage = page || 1;
  var field = sortField || 'id';
  var order = sortOrder || 'DESC';
  var url = BASE_URL + '/list?page=' + currentPage + '&sortField=' + field + '&sortOrder=' + order;

  return fetch(url, { method: 'GET', credentials: 'include' })
    .then(checkResponseStatus)
    .then(function (response) { return response.json(); })
    .then(function (json) {
      json = checkLoginStatus(json);
      console.log("公共：",json)
      return json;
    })
    .catch(function (error) {
      console.log('animeApi', '获取列表失败', error);
      throw error;
    });
}


export function fetchPublicAnimeByName(animeName,page,sortField,sortOrder) {
  var currentPage = page || 1;
  var field = sortField || 'id';
  var order = sortOrder || 'DESC';
  var url = BASE_URL + '/ByName?animeName=' + encodeURIComponent(animeName)+'&page=' + currentPage + '&sortField=' + field + '&sortOrder=' + order;;

  return fetch(url, { method: 'GET', credentials: 'include' })
    .then(checkResponseStatus)
    .then(function (response) { return response.json(); })
    .then(function (json) {
      json = checkLoginStatus(json);
      console.log('animeApi', '获取动漫成功', json);
      return json;
    })
    .catch(function (error) {
      console.log('animeApi', '按名称搜索失败', error);
      throw error;
    });
    
}

export function fetchFavorite(id){
  var url = BASE_URL + '/favorite'
  return fetch(url,{method:'POST',credentials: 'include'})
  .then(checkResponseStatus)
  .then(function (response) { return response.json(); })
    .then(function (json) {
      json = checkLoginStatus(json);
      
      return json;
    })
    .catch(function (error) {
      console.log('Public', '收藏状态修改失败', error);
      throw error;
    });
}

export function fetchPublicAnimeCount() {
  var url = BASE_URL + '/count';

  return fetch(url, { method: 'GET', credentials: 'include' })
    .then(checkResponseStatus)
    .then(function (response) { return response.json(); })
    .then(function (json) {
      json = checkLoginStatus(json);
      
      return json;
    })
    .catch(function (error) {
      console.log('Public', '获取总数失败', error);
      throw error;
    });
}

export async function fetchPublicAnimeCountByName(animeName) {
  var url = BASE_URL + '/name/count?animeName=' + encodeURIComponent(animeName);
  var res = await fetch(url, { method: 'GET', credentials: 'include' });
  return res.json();
}

export function fetchPublicAnimeById(id) {
  return fetch(BASE_URL + '/' + id, { method: 'GET', credentials: 'include' })
    .then(checkResponseStatus)
    .then(function (res) { 
      var json = res.json()
      console.log("api:",json)
      return json; 
    })
    .then(function (json) {  return checkLoginStatus(json); });
}