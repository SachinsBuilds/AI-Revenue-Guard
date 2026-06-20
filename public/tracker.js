//Tracker.js

const apiKey = document.currentScript.getAttribute('data-api-key')
console.log(apiKey)

let lastsenttime = 0




let lastElement = null;
let clickcount = 0;
let firstClickTime = null;

const sessionId = Math.random().toString(36).substring(2);
const clickEvents = []
const intialSnap = document.documentElement.outerHTML;
console.log(intialSnap)
const initialWidth = window.innerWidth;
const initialHeight = window.innerHeight;
console.log("Initial Width: ",initialWidth)
console.log("Initial Height: ",initialHeight)
const clickdata = window.addEventListener("click" , (click) => {
  //Session Replay Again Trying to Make

console.log("SEssion Replay Data x one: ",click.timeStamp)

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
console.log("Element Name: ",tags)
console.log("Role of User Element: ",role)
console.log("Cursor PLaced: ",cursor)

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

          fetch('https://ai-revenue-guard-production-e120.up.railway.app/ingest',{
          method:'POST',
          headers:{'Content-type':'application/json'},
          body:JSON.stringify({apiKey,sessionId,eventType:"dead_click",url:window.location.href,elementSelector:element,message:"Dead Click Detected",intialSnap:intialSnap,initialHeight,initialWidth})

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
        // const element2 = click.target;
        console.log("Timming Changes: ",firstClickTime)
        
        // console.log("Rage Clicked Element: ",elementToString)

        

      
        const rageMouseEventX = click.clientX;
        const rageMouseEventY = click.clientY;
        // const rageMouseEventX = click.pageX;
        // const rageMouseEventY=click.pageY;

        clickEvents.push({
          type:"Rage Clicked",
          x: rageMouseEventX,
          y:rageMouseEventY
        })
        console.log("Click Events arrays: ",clickEvents)
        console.log("Rage Event Targetting X: ",rageMouseEventX)
        console.log("Rage Event Targetting Y: ",rageMouseEventY);

   (async(element) => {
        await fetch('https://ai-revenue-guard-production-e120.up.railway.app/ingest',{
          method:'POST',
          headers:{'Content-type':'application/json'},
          body:JSON.stringify({apiKey,sessionId,eventType:"rage_clicked",url:window.location.href,elementSelector:element,message:"Rage Click Detected",intialSnap:intialSnap})

          
        })

       await fetch('https://ai-revenue-guard-production-e120.up.railway.app/rage-event',{
          method:'POST',
          headers:{'Content-type':'application/json'},
          body:JSON.stringify({apiKey,sessionId,eventType:"rage_clicked",url:window.location.href,elementSelector:element,message:"Rage Click Detected",intialSnap:intialSnap,clickEvents})

          
        })
        // clickEvents.length=0
   })(element)
       

        // fetch('http://localhost:3001/replay',{
        //   method:'POST',
        //   headers:{'Content-type':'application/json'},
        //   body:JSON.stringify({clickEvents})
        // })
//           html2canvas(document.querySelector(url)).then(canvas => {
//     document.body.appendChild(canvas)
//     console.log(canvas)
// });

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
    fetch('https://ai-revenue-guard-production-e120.up.railway.app/ingest',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({apiKey,sessionId,url,source,message,error,intialSnap:intialSnap})
})
    return true

}

const sessionEvents = []

// window.addEventListener("click",(click) => {
//   console.log("Session Replay Events",click)
//   //Mouse Move Events
//   const mousex = click.x;
//   const mousey = click.y;
//   const timestampreplay = click.timeStamp;

//   console.log(mousex)
//   console.log(mousey)
//   console.log(timestampreplay)

//   sessionEvents.push({
//     mousex,
//     mousey,
//     timestampreplay
//   })
//   console.log(sessionEvents)


//   //Scroll Events
//   const scrollx = click.screenX;
//   const scrolly = click.screenY;
//   const timeStampScroll = click.timeStamp;

//   console.log(scrollx)
//   console.log(scrolly)
//   console.log(timeStampScroll)

//   sessionEvents.push({
//     scrollx,
//     scrolly,
//     timeStampScroll
//   })
//   console.log(sessionEvents)

// })



window.addEventListener("mousemove", (e) => {
  const type= 'mousemove'
  const x = e.clientX;
  const y = e.clientY;
  const timestampmouse = e.timeStamp


  sessionEvents.push({
    type,
    x,
    y,
    timestampmouse
  })

  console.log(sessionEvents)
})


window.addEventListener("scroll", () => {
  const scrollXData = window.scrollX;
  const scrollYData = window.scrollY;
  console.log("Scroll Data: ",scrollXData)
  console.log("Scroll Data Y: ",scrollYData)
  const ScrollTimeStamp = Date.now();

  sessionEvents.push({
    type:"scrolls",
    scrollXData,
    scrollYData,
    ScrollTimeStamp
  })
  console.log(sessionEvents)


})


setInterval(async () => {
  if(sessionEvents.length > 0){
    const sendreplay= await fetch('https://ai-revenue-guard-production-e120.up.railway.app/replay',{
      method:'POST',
      headers:{'Content-type':'application/json'},
      body:JSON.stringify({sessionEvents,apiKey,sessionId,intialSnap:intialSnap})
    })
    // sessionEvents.length = 0
  }
},5000)


// const beforeunload = window.addEventListener("beforeunload",(e) => {
//   navigator.sendBeacon('http://localhost:3001/replay',JSON.stringify({sessionEvents,apiKey,sessionId}))
// })


// scriptErrorChecker()





