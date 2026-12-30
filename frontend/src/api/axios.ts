import axios from "axios";

export default axios.create({
    baseURL:"https://cod-replies-backed-pens.trycloudflare.com",
    headers:{
        "Content-Type":"application/json" 
    }
});