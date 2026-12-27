import {useEffect,useState} from "react";
let loading:Promise<unknown>|undefined;
export function useFotonModel(enabled:boolean){
 const [ready,setReady]=useState(false);const [failed,setFailed]=useState(false);
 useEffect(()=>{if(!enabled)return;let alive=true;
  loading??=import("@google/model-viewer");
  loading.then(()=>{if(alive)setReady(true);},()=>{if(alive)setFailed(true);});
  return()=>{alive=false;};
 },[enabled]);
 return {ready:enabled&&ready,failed};
}
