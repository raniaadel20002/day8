/**
 * Load tasks from JSON file named "data/tasks.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
const fs = require('fs');

function loadTasks(tasks) {
    try {
        return JSON.parse(fs.readFileSync(tasks));
    } catch (error) {
        console.error(`error${tasks}:`, error.message);
        return [];
    }
}

/**
 * Save tasks to JSON file named "data/tasks.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveTasks(tasks) {
    try {
        fs.writeFileSync(tasks, JSON.stringify(tasks));
    } catch (error) {
        console.error(`error${tasks}:`, error.message);
    }
}

/**
 * Load users from JSON file named "data/users.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function loadUsers(users) {
    try {
        return JSON.parse(fs.readFileSync(users));
    } catch (error) {
        console.error(`error${users}:`, error.message);
        return [];
    }
}

/**
 * Save users to JSON file named "data/users.json"
 *
 * @param {string} dbFile
 *     This is the path to the json file
 */
function saveUsers(users) {
    try {
        fs.writeFileSync(users, JSON.stringify(users));
    } catch (error) {
        console.error(`error${users}:`, error.message);
    }
}

/**
 * This function will save logged in user to a file named "data/loggedInUser.json"
 *
 * @param {{username: string, email: string, role: 'ADMIN' | 'USER'}} user
 *     This is the user object that will be saved to the file
 */
function saveLoggedInUser(user) {
    try {
        fs.writeFileSync("data/loggedInUser.json", JSON.stringify(user));
    } catch (error) {
        console.error(`error${user}:`, error.message);
    }   
}

/**
 * This function will load logged in user from a file named "data/loggedInUser.json"
 * if file does not exist or file is empty it will return null
 *
 * @returns {{username: string, email: string, role: 'ADMIN' | 'USER'} | null} user
 *     This is the user object that will be loaded from the file or null
 *     if file does not exist or file is empty
 */
function loadLoggedInUser() {
    try {
        return JSON.parse(fs.readFileSync("data/loggedInUser.json"));
    } catch (error) {
        console.error(`error:`, error.message);
        return null;
    }
}
module.exports = {
    loadTasks,
    saveTasks,
    loadUsers,
    saveUsers,
    saveLoggedInUser,
    loadLoggedInUser
}
