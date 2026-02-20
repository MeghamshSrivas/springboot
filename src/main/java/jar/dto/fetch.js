fetch("http://localhost:8080/api/users", {
    method: "GET",
    headers: {
        "Authorization": "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJuaWtoaWwiLCJpYXQiOjE3NzE1Njc4OTUsImV4cCI6MTc3MTY1NDI5NX0.QigNJHxaN9SD_hTswpeeWbxWqc_Mzap3DwJAZYnI6U0"
    }
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error(err));