import axios from "axios";

export default axios.create({
    baseURL:"https://productions-occasions-propecia-freebsd.trycloudflare.com",
    headers:{
        "Content-Type":"application/json"
    }
});