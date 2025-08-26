// Express Server Entry Point
const express = require('express');
const { loadTasks, saveTasks, loadUsers, saveUsers, saveLoggedInUser, loadLoggedInUser } = require('./utils');
const QueryString = require('qs');



const app = express();
const PORT = 6060;

// Local Database
const tasks = [];
const users = [];

loadTasks(tasks, "data/tasks.json");
loadUsers(users, "data/users.json");
const loggedInUSer = loadLoggedInUser(users, "data/loggedInUser.json");

if (tasks.length > 0) {
    tasks[0].i = "newtask";
    saveTasks(tasks, "data/tasks.json");
}

if (users.length > 0) {
    users[0].i = "newuser";
    saveUsers(users, "data/users.json");
}

if (users.length > 0) {
    saveLoggedInUser = users[0];
    saveLoggedInUser(loggedInUSer, "data/loggedInUser.json");
}

// Middleware
app.use(express.json());

// Routes
app.get('/api/tasks', (req, res) => {
    // should get all tasks from tasks array
    const tasks = loadTasks("data/tasks.json");
    res.json(tasks);
});

app.get('/api/tasks/search', (req, res) => {
    // query string should contain keyword and we should search in tasks array using this keyword
    // If the keyword exists on title or description we should respond with this task
    const keyword = req.query.keyword;
    const filteredTasks = tasks.filter(task => task.title.includes(keyword) || task.description.includes(keyword));
    res.json(filteredTasks);
});

// YOU MUST BE LOGGED IN TO DO IT
app.post('/api/tasks', (req, res) => {
    const { title, description, priority, username } = req.body;
    const task = { title, description, priority };
    if (!title || !description || !priority || !username) {
        res.json({ error: "All fields are required" });
        return;
    }
    if (priority !== "high" && priority !== "low" && priority !== "medium") {
        res.json({ error: "Invalid priority" });
        return;
    }
    tasks.push(task);
    // KEEP THIS CODE AFTER ADDING TASK TO TASKS ARRAY
    saveTasks(tasks, "data/tasks.json");
    res.json(task);
});

// YOU MUST BE LOGGED IN TO DO IT OR YOU ARE THE CREATOR OF THE TASK
app.delete('/api/tasks/', (req, res) => {
    // request should contain id of task to delete
    const tasksId = loadTasks("data/tasks.json");
    let tasks = tasksId.filter(task => task.id !== tasksId);

    if (tasks.length === tasksId.length) {
       return res.json({ error: "Task not found" });
    }
    // KEEP THIS CODE AFTER ADDING TASK TO TASKS ARRAY
    saveTasks(tasks, "data/tasks.json");
    res.json({ message: "Task deleted successfully" });
});

app.get("/profile", (req, res) => {
    const keyword = req.query.keyword;
    const filteredUsers = users.filter(user => user.username.includes(keyword) || user.email.includes(keyword));
    res.json(filteredUsers);
    // we get query string from req and search user in users array
});

// YOU MUST BE LOGGED IN AND HAVE ADMIN ROLE TO DO IT
app.delete("/profile", (req, res) => {
    const keyword = req.query.keyword;
    const filteredUsers = users.filter(user => user.username.includes(keyword) || user.email.includes(keyword));
    res.json(filteredUsers);

    if(filteredUsers.length === users.length) {
        return res.json({ error: "User not found" });
    }
    // KEEP THIS CODE AFTER ADDING USER TO USERS ARRAY
    saveUsers(filteredUsers, "data/users.json");
    res.json({ message: "User deleted successfully" });

    // we get query string from req and search user in users array then delete this user
});

app.post("/register", (req, res) => {
    // body should contain these info username, email, password
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.json({ error: "All fields are required" });

    }
    const userExists = users.some(user => user.username === username || user.email === email);
    if (userExists) {
        return res.json({ error: "User already exists" });

    }
    const user = { username, email, password };
    users.push(user);
    // KEEP THIS CODE AFTER ADDING USER TO USERS ARRAY
    res.json({ message: "User registered successfully", user });
    saveTasks(users, "data/users.json");

});

app.post("/login", (req, res) => {
    const { username, email, password } = req.body;
    if ((!username && !email) || !password) {
        return res.json({ error: "All fields are required" });
    }
    const user = users.find(user => user.username === username || user.email === email);
    if (!user) {
        return res.json({ error: "User not found" });
    }
    if (user.password !== password) {
        return res.json({ error: "Invalid password" });
    }
    res.json({ message: "User logged in successfully", user });
    // body should contain these info username or email, password
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

