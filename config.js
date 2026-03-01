// API Configuration
// IMPORTANT: Replace with your actual Coze API token
const CONFIG = {
    // Get your token from: https://www.coze.com/open/oauth/pats
    API_TOKEN: "eyJhbGciOiJSUzI1NiIsImtpZCI6ImY2MjJjYjljLThkZjYtNDRlNy04Y2ZmLTNmZTY0MDU4OWVkZSJ9.eyJpc3MiOiJodHRwczovL2FwaS5jb3plLmNuIiwiYXVkIjpbIkpmb3haZ1NaZTZsTVVJaGFoc0Rrd2Z5MEhCWWs5d1lJIl0sImV4cCI6ODIxMDI2Njg3Njc5OSwiaWF0IjoxNzcyMTYzMzgyLCJzdWIiOiJzcGlmZmU6Ly9hcGkuY296ZS5jbi93b3JrbG9hZF9pZGVudGl0eS9pZDo3NjExMzc1NjA1NTI2ODIyOTU0Iiwic3JjIjoiaW5ib3VuZF9hdXRoX2FjY2Vzc190b2tlbl9pZDo3NjExMzgzNzcwNTAyOTIyMjg2In0.j7fVyVAmPixVrdIbPCVFHr6TV5sizkrtQE-9VuVplILoGfXdzuiRyqm888Ih0jfuaw7UGKM0ufp9FQY-kUuUqGTlfgtVD52PSNiwJiPt5oFPnN7FNozHAxpiE_GYaex6q04HOKNmJgiajz-O4WnMWA8KUOibSi4z0-PcIfxu1EDHL8TWkwkCPhX4mi41u444VV1q-bVm8XNdq7II2tl3OqMHRt9ozRGbw-Rz4zDoe71jXPXgpA4aq3jUT1TXaHMMKX59-Aame-dHqIDDFxbQ1AnbaLkwsw6Qvkxu1kaxeYuqCqoIpHWncss9IeQVJkJSGi0aXqSH7Awq3LM9cI4_hw",
    
    API_URL: "https://v8tmjtkbqk.coze.site/stream_run",
    PROJECT_ID: "7611372400189669419",
    
    // Server configuration
    SERVER_PORT: 3000
};

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
