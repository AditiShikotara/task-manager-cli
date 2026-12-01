import { addTask, deleteTask, listTasks, markDone } from "./taskService";

const [command, ...args] = process.argv.slice(2);

switch (command) {
  case "add": {
    const title = args.join(" ");
    if (!title) {
      console.log('Title do: npm run dev add "Buy milk"');
      break;
    }
    const task = addTask(title);
    console.log(`Task added: #${task.id} ${task.title}`);
    break;
  }

  case "list": {
    const tasks = listTasks();
    if (tasks.length === 0) {
      console.log("Koi task nahi hai.");
      break;
    }
    tasks.forEach((t) => {
      const mark = t.status === "done" ? "[x]" : "[ ]";
      console.log(`${mark} #${t.id} ${t.title}`);
    });
    break;
  }

  case "done": {
    const task = markDone(Number(args[0]));
    console.log(task ? `Done: ${task.title}` : "Task nahi mila.");
    break;
  }

  case "delete": {
    const ok = deleteTask(Number(args[0]));
    console.log(ok ? "Task delete ho gaya." : "Task nahi mila.");
    break;
  }

  default:
    console.log("Commands: add <title> | list | done <id> | delete <id>");
}