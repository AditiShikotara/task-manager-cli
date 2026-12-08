import { Content, FunctionDeclaration, GoogleGenAI, Type } from "@google/genai";
import readline from "readline/promises";
import { addTask, deleteTask, listTasks, markDone } from "./taskService";

const ai = new GoogleGenAI({});
const MODEL = "gemini-3.5-flash-lite"; // current naam quickstart page se check kar lena
const MAX_STEPS = 5;

const SYSTEM_PROMPT =
  "Tum ek task manager assistant ho. Tasks manage karne ke liye diye gaye tools use karo. Hinglish me chhote jawab do.";

// ---------- Hissa 2: Menu card (tools ki list) ----------
const functionDeclarations: FunctionDeclaration[] = [
  {
    name: "add_task",
    description: "Naya task add karta hai",
    parameters: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: "Task ka title" },
      },
      required: ["title"],
    },
  },
  {
    name: "list_tasks",
    description: "Saare tasks ki list deta hai",
  },
  {
    name: "mark_done",
    description: "Task ko done mark karta hai",
    parameters: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.NUMBER, description: "Task ki id" },
      },
      required: ["id"],
    },
  },
  {
    name: "delete_task",
    description: "Task ko delete karta hai",
    parameters: {
      type: Type.OBJECT,
      properties: {
        id: { type: Type.NUMBER, description: "Task ki id" },
      },
      required: ["id"],
    },
  },
];

// ---------- Hissa 3: Chef (asli kaam) ----------
type ToolArgs = Record<string, unknown>;

function runTool(name: string, args: ToolArgs): unknown {
  switch (name) {
    case "add_task": {
      const title = args.title;
      if (typeof title !== "string") return { error: "title text hona chahiye" };
      return addTask(title);
    }
    case "list_tasks":
      return listTasks();
    case "mark_done": {
      const id = args.id;
      if (typeof id !== "number") return { error: "id number honi chahiye" };
      return markDone(id) ?? { error: "Task nahi mila" };
    }
    case "delete_task": {
      const id = args.id;
      if (typeof id !== "number") return { error: "id number honi chahiye" };
      return deleteTask(id) ? { success: true } : { error: "Task nahi mila" };
    }
    default:
      return { error: `Unknown tool: ${name}` };
  }
}

// ---------- Hissa 4a: Waiter ka loop ----------
async function ask(contents: Content[]): Promise<string> {
  for (let step = 0; step < MAX_STEPS; step++) {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        tools: [{ functionDeclarations }],
      },
    });

    const calls = response.functionCalls;

    if (!calls || calls.length === 0) {
      return response.text ?? "";
    }

    const modelContent = response.candidates?.[0]?.content;
    if (modelContent) contents.push(modelContent);

    const parts = calls.map((call) => {
      const name = call.name ?? "";
      const result = runTool(name, (call.args ?? {}) as ToolArgs);
      console.log(`  [tool] ${name}(${JSON.stringify(call.args)})`);
      return { functionResponse: { name, response: { result }, id: call.id } };
    });

    contents.push({ role: "user", parts });
  }

  return "Bahut zyada steps ho gaye, isliye ruk gayi.";
}

// ---------- Hissa 4b: main (terminal) ----------
async function main(): Promise<void> {
  const contents: Content[] = [];
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log("Task Agent ready! Band karne ke liye 'exit' likho.\n");

  while (true) {
    const userText = (await rl.question("Tum: ")).trim();
    if (userText === "") continue;
    if (userText.toLowerCase() === "exit") break;

    contents.push({ role: "user", parts: [{ text: userText }] });

    try {
      const answer = await ask(contents);
      console.log(`AI: ${answer}\n`);
    } catch (error) {
      console.log("Error:", error instanceof Error ? error.message : error, "\n");
    }
  }

  rl.close();
}

main();