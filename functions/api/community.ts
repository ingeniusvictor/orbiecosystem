import { communityResponse,type CommunityEnv } from "../../src/community/server";
export const onRequest=({request,env}:{request:Request;env:CommunityEnv})=>communityResponse(request,env);
