//sync

console.log("sync program\n\n")
console.log("start")
task1=()=>{
  console.log("task1 running")
}
console.log("end")



// async

console.log("begin");
time1=setTimeout(()=>{
  console.log("after 1 second it will run")
},1000)

console.log("stop");
