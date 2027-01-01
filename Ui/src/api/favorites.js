const BASE_URL = 'http://localhost:8080/api//favorite';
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

export function fetchSelect(id){
  var url = BASE_URL + '/select'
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
export function fetchDelete(id){
  var url = BASE_URL + '/delect'
  return fetch(url,{method:'POST',credentials: 'include'})
  .then(checkResponseStatus)
  .then(function (response) { return response.json(); })
    .then(function (json) {
      json = checkLoginStatus(json);
      
      return json;
    })
    .catch(function (error) {
      console.log('Public', '收藏状态删除失败', error);
      throw error;
    });
}
export function fetchInsert(id){
  var url = BASE_URL + '/insert'
  .then(checkResponseStatus)
  .then(function (response) { return response.json(); })
    .then(function (json) {
      json = checkLoginStatus(json);
      
      return json;
    })
    .catch(function (error) {
      console.log('Public', '收藏状态加入失败', error);
      throw error;
    });
}
