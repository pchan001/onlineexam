/*
    Team: SWE4724 Capstone Project - Fall 2025
    Owner: Preethi Chandrashekar
    Client/Mentor: Prof. Yan Huang
    Description: The axios file define the base url for the django api layer
*/
import axios from "axios";

const api = axios.create({
  baseURL: "http://ec2-18-119-175-34.us-east-2.compute.amazonaws.com:8000/api", // Django backend
});

export default api;
