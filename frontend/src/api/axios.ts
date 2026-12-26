import axios from "axios";

export default axios.create({
    baseURL:"http://3.108.65.201:8080",
    headers:{
        "Content-Type":"application/json"
    }
});