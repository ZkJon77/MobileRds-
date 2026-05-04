import { API_URL } from "../utils/constants";
import { Task,TaskFormData } from "../types";

async function extractErrorMessage(response:Response,fallback:string):Promise<string> {
    
}
try{
    const data =await Response.json();
    return data.error || fallback;
}catch{
    return fallback;
}
{
    async function fetchAllTask(signal:AbortSignal):Promise<Task[]> {
        const response =await fetch(API_URL,{signal});
        if(!response.ok) throw new Error ("Erro ao carregar tarefas")
            return response.json
    }
}
{
    async function createTaskRequest(taskData:taskFormData):promise<Task> {
        
    }
}