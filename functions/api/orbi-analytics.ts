import { analyticsResponse,type CommunityEnv } from "../../src/community/server";
export const onRequest=({request,env}:{request:Request;env:CommunityEnv})=>analyticsResponse(request,env);
