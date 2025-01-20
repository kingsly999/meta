import axios from 'axios';

// Create an axios instance with the base URL
const axiosPublic = axios.create({
  baseURL: 'http://stu.globalknowledgetech.com:5002',
});

export default axiosPublic;