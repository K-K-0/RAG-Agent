import axios from "axios";

export default axios.create({
    baseURL:"https://roy-syndicate-sonic-reads.trycloudflare.com",
    headers:{
        "Content-Type":"application/json"
    }
});