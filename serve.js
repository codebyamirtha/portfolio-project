const http=require("node:http");
const fs=require("node:fs");
const path=require("node:path");

const root=__dirname;
const port=Number(process.env.PORT)||8080;
const contentTypes={
  ".css":"text/css; charset=utf-8",
  ".docx":"application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".html":"text/html; charset=utf-8",
  ".js":"text/javascript; charset=utf-8",
  ".json":"application/json; charset=utf-8",
  ".png":"image/png",
  ".pdf":"application/pdf",
  ".webmanifest":"application/manifest+json",
  ".webp":"image/webp"
};

http.createServer((request,response)=>{
  if(request.method!=="GET"&&request.method!=="HEAD"){
    response.writeHead(405,{Allow:"GET, HEAD"});
    response.end();
    return;
  }

  let pathname;
  try{
    pathname=decodeURIComponent(new URL(request.url,"http://localhost").pathname);
  }catch{
    response.writeHead(400);
    response.end("Bad request");
    return;
  }

  const requestedPath=path.resolve(root,"."+pathname);
  if(requestedPath!==root&&!requestedPath.startsWith(root+path.sep)){
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  const filePath=pathname.endsWith("/")||requestedPath===root
    ?path.join(requestedPath,"index.html")
    :requestedPath;

  fs.readFile(filePath,(error,data)=>{
    if(error){
      response.writeHead(error.code==="ENOENT"?404:500);
      response.end(error.code==="ENOENT"?"Not found":"Server error");
      return;
    }

    response.writeHead(200,{
      "Content-Type":contentTypes[path.extname(filePath)]||"application/octet-stream",
      "X-Content-Type-Options":"nosniff"
    });
    response.end(request.method==="HEAD"?undefined:data);
  });
}).listen(port,"127.0.0.1",()=>{
  console.log("Portfolio available at http://localhost:"+port);
  console.log("Press Ctrl+C to stop the server.");
});
