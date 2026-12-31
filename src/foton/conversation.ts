import {verifiedReply} from "./knowledge";
import type {LocalModelResult} from "./useLocalModel";

export type ConversationTurn={
 id:number; question:string; reply:ReturnType<typeof verifiedReply>; thanks:boolean;
 status:"verified"|"queued"|"generating"|"complete"|"interrupted"; generated?:LocalModelResult;
};
export const MAX_PENDING=3;
export function newTurn(id:number,question:string,turns:readonly ConversationTurn[],useAI:boolean):ConversationTurn{
 const previous=[...turns].reverse().find(t=>!t.thanks);
 const thanks=/^(muchas )?gracias[!. ]*$/i.test(question);
 const reply=verifiedReply(question,previous?.reply.sources);
 return {id,question,reply,thanks,status:useAI&&!thanks&&reply.sources.length?"queued":"verified"};
}
export function recentHistory(turns:readonly ConversationTurn[],id:number){
 return turns.filter(t=>t.id<id&&!t.thanks).slice(-3).map(t=>"Pregunta: "+t.question.slice(0,150)+"\nTemas verificados: "+t.reply.sources.map(f=>f.title).join(", ")).join("\n\n").slice(-900);
}
export function completeTurn(turns:readonly ConversationTurn[],id:number,result:LocalModelResult|null){
 return turns.map(t=>t.id===id?{...t,status:result?.text?"complete" as const:"interrupted" as const,generated:result?.text?result:undefined}:t);
}
export function interruptPending(turns:readonly ConversationTurn[]){
 return turns.map(t=>t.status==="queued"||t.status==="generating"?{...t,status:"interrupted" as const}:t);
}
