import axios from "axios";

export default axios.create({
    baseURL:"https://continental-available-moss-hiking.trycloudflare.com",
    headers:{
        "Content-Type":"application/json"
    }
});