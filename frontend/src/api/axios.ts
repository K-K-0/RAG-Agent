import axios from "axios";

export default axios.create({
    baseURL:"https://lists-christine-fort-fiction.trycloudflare.com",
    headers:{
        "Content-Type":"application/json"
    }
});