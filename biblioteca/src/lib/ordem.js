export function demonstrarOrdem() {
  setTimeout(() => console.log("macrotask"), 0) 

  Promise.resolve().then(() => console.log("microtask"))

  console.log("sincrono")
}