import { analyticsResponse,type CommunityEnv } from "../../src/community/server";

// Temporary, preview-only readiness check. Never return binding contents.
export const onRequest=({request,env}:{request:Request;env:CommunityEnv})=>{
 const url=new URL(request.url);
 if(request.method==="GET"&&url.hostname==="feature-orbi-community-analy.orbiecosystemweb.pages.dev"&&url.searchParams.get("diagnostic")==="1"){
  const key=env.ORBI_ANALYTICS_KEY;
  const isHex=(value:string)=>/^[a-f0-9]{64}$/i.test(value);
  const readiness=typeof key!=="string"||!key?"missing":isHex(key)?"valid-format":isHex(key.trim())?"surrounding-whitespace":"invalid-format";
  return Response.json({analyticsKey:readiness,turnstileSitekeyConfigured:Boolean(env.ORBI_TURNSTILE_SITEKEY),turnstileSecretConfigured:Boolean(env.ORBI_TURNSTILE_SECRET),databaseBound:Boolean(env.ORBI_ENGAGEMENT)},{headers:{"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow"}});
 }
 return analyticsResponse(request,env);
};
