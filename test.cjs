const fs=require('node:fs'),assert=require('node:assert/strict')
const js=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
let seed=2785488
Math.random=()=>((seed=(seed*16807)%2147483647)/2147483647)
const elements={}
global.document={getElementById:id=>elements[id]??={getContext:()=>({}),classList:{add(){},remove(){}},style:{},dataset:{},selectedIndex:0},querySelectorAll:()=>[],addEventListener(){}}
global.window={addEventListener(){}}
eval(js.slice(0,js.indexOf('resize();lobby();requestAnimationFrame'))+'\n'+fs.readFileSync('cases','utf8'))
