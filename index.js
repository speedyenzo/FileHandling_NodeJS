const fs = require('fs');
const filePath = "./file.json";

const command = process.argv[2];
const argument = process.argv[3];

const loadTask = () => {
  try {
    return JSON.parse(((fs.readFileSync(filePath)).toString()));
  } catch (error) {
    return [];
  }
}

const tasks = loadTask();


const saveTask = (tasks) => {
  fs.writeFileSync(filePath,(JSON.stringify(tasks)));
}

const addTasks = (task) => {
  const _id = Date.now();
  tasks.push({_id,task});
  saveTask(tasks);
  console.log("Task added ",task);
  
}

const listTasks = () => {
  tasks.forEach((task,index) => {
    console.log(index + 1, " ", task.task);
  })
}

const removeTask = (args) => {
  const newTasks = tasks.filter(task => {
    return task.task !== args;
  })
  saveTask(newTasks);
}

if (command === "add") {
  addTasks(argument);
} else if (command === "list") {
  listTasks();
} else if (command === "remove") {
  removeTask(argument);
}