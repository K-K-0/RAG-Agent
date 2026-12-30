import axios from "axios";

export default axios.create({
    baseURL:"https://kentucky-fellow-lessons-lived.trycloudflare.com",
    headers:{
        "Content-Type":"application/json" 
    }
});