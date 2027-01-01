import { engagementResponse, type EngagementDB } from "../../src/engagement/server";
export const onRequest=({request,env}:{request:Request;env:{ORBI_ENGAGEMENT?:EngagementDB}})=>engagementResponse(request,env.ORBI_ENGAGEMENT);
