import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import fotonHandler from "../api/foton-chat.ts";
import { communityResponse, analyticsResponse } from "../src/community/server.ts";
import { engagementResponse } from "../src/engagement/server.ts";
import { gzipSync } from "node:zlib";

const root = resolve(process.env.ORBI_DIST || "dist");
const config = JSON.parse(await readFile("vercel.json","utf8"));
const common = Object.fromEntries(config.headers[0].headers.map(h=>[h.key,h.value]));
const csp = config.headers[1].headers[0].value;
const avatarCsp = config.headers.find(h=>h.source==="/foton-lab").headers[0].value;
const avatarPages=new Set(["/","/divisiones/desarrollo","/divisiones/empresas","/divisiones/academy","/divisiones/instalaciones","/divisiones/sleep","/juegos","/foton-lab"]);
const workerCsp = config.headers.find(h=>h.source==="/assets/foton-lab/:path*").headers[0].value;
const mime = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".json":"application/json",".xml":"application/xml",".txt":"text/plain; charset=utf-8",".webp":"image/webp",".jpg":"image/jpeg",".jpeg":"image/jpeg",".png":"image/png",".svg":"image/svg+xml",".woff2":"font/woff2",".mp4":"video/mp4",".mp3":"audio/mpeg",".ogg":"audio/ogg",".vtt":"text/vtt"};
export function releaseServer({compression=true,security=true,engagementDB=undefined,communityEnv=undefined,communityVerifier=undefined} = {}) {
  return createServer(async(req,res)=>{
    try {
      const path = decodeURIComponent(new URL(req.url,"http://localhost").pathname);
      if(path==="/api/community"||path==="/api/orbi-analytics"){
        const parts=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>8192){res.writeHead(413).end();return;}parts.push(chunk);}
        const request=new Request("http://"+req.headers.host+req.url,{method:req.method,headers:req.headers,...(req.method==="POST"?{body:Buffer.concat(parts)}:{})});
        const env={ORBI_ENGAGEMENT:engagementDB,...communityEnv};
        const response=await (path==="/api/community"?communityResponse(request,env,new Date(),communityVerifier):analyticsResponse(request,env));
        res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));return;
      }
      if(path==="/api/engagement"){
        const parts=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>160){res.writeHead(413).end();return;}parts.push(chunk);}
        const request=new Request("http://"+req.headers.host+req.url,{method:req.method,headers:req.headers,...(req.method==="POST"?{body:Buffer.concat(parts)}:{})});
        const response=await engagementResponse(request,engagementDB);
        res.writeHead(response.status,Object.fromEntries(response.headers));
        res.end(Buffer.from(await response.arrayBuffer()));return;
      }
      if(path==="/api/foton-chat"){
        const parts=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>4096){res.writeHead(413).end();return;}parts.push(chunk);}
        req.body=Buffer.concat(parts).toString("utf8");res.status=code=>{res.statusCode=code;return res};res.json=body=>{res.setHeader("Content-Type","application/json");res.end(JSON.stringify(body))};await fotonHandler(req,res);return;
      }
      if(path==="/projects/orbi-PVMetrics"){res.writeHead(301,{Location:"/projects/orbi-pvmetrics"}).end();return;}
      let file=resolve(root,"."+path);
      if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end();return;}
      let status=200;
      try{if((await stat(file)).isDirectory())file=resolve(file,"index.html");await stat(file);}
      catch{file=resolve(root,"404.html");status=404;}
      const type=extname(file)===".mjs"?"text/javascript; charset=utf-8":mime[extname(file)]||"application/octet-stream";
      let body=await readFile(file);
      let headers={"Content-Type":type,...(security?common:{}),...(security&&!/^\/orbi-docs(?:\/|$)/.test(path)?{"Content-Security-Policy":path.startsWith("/assets/foton-lab/")?workerCsp:avatarPages.has(path.replace(/\/$/,"")||"/")?avatarCsp:csp}:{}),...(path.startsWith("/assets/build/")?{"Cache-Control":"public, max-age=31536000, immutable"}:{"Cache-Control":"no-cache"})};
      const range = /^(?:bytes=)(\d+)-(\d*)$/.exec(req.headers.range||"");
      if(range&&status===200&&/^(video|audio)\//.test(type)){
        const start=Number(range[1]),end=Math.min(range[2]?Number(range[2]):body.length-1,body.length-1);
        if(start>end){res.writeHead(416,{"Content-Range":`bytes */${body.length}`}).end();return;}
        headers={...headers,"Accept-Ranges":"bytes","Content-Range":`bytes ${start}-${end}/${body.length}`};body=body.subarray(start,end+1);status=206;
      } else if(compression&&/gzip/.test(req.headers["accept-encoding"]||"")&&/^(text\/|application\/(json|xml))/.test(type)){
        body=gzipSync(body);headers={...headers,"Content-Encoding":"gzip","Vary":"Accept-Encoding"};
      }
      res.writeHead(status,{...headers,"Content-Length":body.length});res.end(req.method==="HEAD"?undefined:body);
    }catch(e){res.writeHead(500).end();console.error(e.message);}
  });
}
if(process.argv[1]?.endsWith("release-server.mjs"))releaseServer({compression:process.env.ORBI_GZIP!=="0",security:process.env.ORBI_SECURITY!=="0"}).listen(Number(process.env.PORT||4173),"127.0.0.1",()=>console.log("Release QA server ready"));
