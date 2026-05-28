//Tracker.js

const apiKey = document.currentScript.getAttribute('data-api-key')
console.log(apiKey)

let lastsenttime = 0





let lastElement = null;
let clickcount = 0;
let firstClickTime = null;

const sessionId = Math.random().toString(36).substring(2);
const clickdata = window.addEventListener("click" , (click) => {
  let currenttime = Date.now()
  const getonetime = currenttime - lastsenttime;
console.log("Current Timming: ",getonetime.toString())

if(getonetime < 2000){
  console.log("404")
}else{
  lastsenttime = getonetime
  console.log(getonetime)
}
    console.log("Error Occured here")

    console.log(click)
    console.log(sessionId)

    const now = click.timeStamp;

 console.log(click)

 const tags = click.target.tagName;
 const role = click.target.getAttribute('role')
 const cursor = window.getComputedStyle(click.target).cursor;
const tagssmall = tags.toLowerCase()

const TagListName = ['button','texarea','select']

let domChanged = false;

const observer = new MutationObserver(() => {
  domChanged = true
}) 

console.log(observer) 
observer.observe(document.body,{childList: true,attributes: true,subtree:true})

const deadclickanchor  = tagssmall === 'a' && (click.target.getAttribute('href') === '#' || click.target.getAttribute('href') === '' || click.target.getAttribute('href') === null)


setTimeout(() => {
  observer.disconnect();
  if(!TagListName.includes(tagssmall) && cursor !== 'pointer' && role===null && !domChanged || deadclickanchor){
        const element = click.target.toString();

          fetch('https://ai-revenue-guard-production.up.railway.app/ingest',{
          method:'POST',
          headers:{'Content-type':'application/json'},
          body:JSON.stringify({apiKey,sessionId,eventType:"dead_click",url:window.location.href,elementSelector:element,message:"Dead Click Detected"})

        })
  }else{
    console.log("No Click Detected")
  }
  domChanged = false
},300)




    if(click.target === lastElement){
      clickcount++
      if(clickcount >= 3 && (now - firstClickTime) < 2500){
        console.log("Rage Click Detected")

        clickcount = 0
        firstClickTime = now;

        const element = click.target.toString();

        fetch('https://ai-revenue-guard-production.up.railway.app/ingest',{
          method:'POST',
          headers:{'Content-type':'application/json'},
          body:JSON.stringify({apiKey,sessionId,eventType:"rage_clicked",url:window.location.href,elementSelector:element,message:"Rage Click Detected"})

        })
      }else{
        console.log("No Rage Clicks")
      }
    }else{
       lastElement = click.target;
       clickcount = 1;
       firstClickTime = now;

      console.log(lastElement)
      console.log(clickcount)
      console.log(firstClickTime)
    }
    

    // console.log(click.timeStamp)
    // console.log(click.view.performance.eventCounts)
    // console.log(click.view.performance.interactionCount)

    
  // const clickcount = click.view.performance.interactionCount;
  const timestamp = click.timeStamp;
  const smalltiming = timestamp.toString()
  console.log(smalltiming)
  console.log(clickcount)

    
})


console.log(sessionId)


window.onerror = function pageerror(message,source,lineno,colno,error){
    console.log("Error: ",message)
    console.log("Source: ",source)
    console.log("Line: ",lineno)
    console.log("Column: ",colno)
    console.log("Error Object: ",error)
    const url = window.location.href
    fetch('https://ai-revenue-guard-production.up.railway.app/ingest',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({apiKey,sessionId,url,source,message,error})
})
    return true

}



