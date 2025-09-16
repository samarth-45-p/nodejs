const http=require('http')
const getCurrentDatetime = require('./datetime')
const math=require('./math')
const getGreeting=require('./greet')

//create a server
const server=http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text-plain'})
    res.end(`hello world\nCurrent date and time:${getCurrentDatetime()}\n Addition(10+35):${math.add(10,35)}\nsubtract(10+35):${math.sub(10,35)}\nmultiplication(10*35):${math.mul(10,35)}\ndivision(10+35):${math.div
        (10,35)}\ngreeting:${getGreeting()}`);
});

//port
server.listen(4000,()=>{
    console.log('server is running at http://localhost:4000');
});

