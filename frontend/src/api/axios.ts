import axios from "axios";

export default axios.create({
    baseURL:"https://root-sender-colleague-retired.trycloudflare.com",
    headers:{
        "Content-Type":"application/json"
    }
});