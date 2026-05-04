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
      const response =await fetch(API_URL,){
        method:"POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({..taskData,completed:false})
      };  
      if(!Response.ok){
        const message =await extractErrorMessage(
            Response, "Erro ao criar tarefa");
            throw new Error(message);
      }
    }
    returm Response.json
}