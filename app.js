require('dotenv').config()
const express = require('express')
const app = express()
const { PrismaClient } = require('@prisma/client')
const {PrismaPg} = require('@prisma/adapter-pg')
const cors = require('cors')
const {GoogleGenAI} = require('@google/genai')
const nodemailer = require('nodemailer')
const { WebClient } = require('@slack/web-api')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const ejs = require('ejs')
const { IncomingWebhook } = require('@slack/webhook')
const mql = require('@microlink/mql')

const adapter = new PrismaPg({connectionString: process.env.DATABASE_URL})
const prisma = new PrismaClient({adapter})


// const urlweb = process.env.data;
// const webhook = new IncomingWebhook(urlweb)



const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({apikey: GEMINI_API_KEY})
const token = process.env.SLACK_TOKEN;
const web = new WebClient(token);


app.use(express.json())
// app.use(cors())

const allowedOrigins = [
  'http://localhost:3000', // For local Next.js development
  'https://ai-revenue-guard.vercel.app' // Replace with your actual production frontend URL
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, curl, or server-to-server fetches)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1 || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true, // Set to true if sending cookies or auth headers
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.set("view engine","ejs")
app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))

const transporter = nodemailer.createTransport({
    host:'smtp.gmail.com',
    port:587,
    secure:false,
    auth:{
        user:process.env.SMTP_USER,
        pass:process.env.SMTP_PASS
    }
})


 


app.post('/ingest', async function(req, res) {
 
    try {
        
           const { apiKey, userId, sessionId, url, elementSelector, eventType, message, timestamp, deviceInfo,pageerror,clickdata,source,error,intialSnap,initialWidth,initialHeight } = req.body;
 
        //    const ClickDestructured = clickEvents.filter(c => c.type==="Rage Clicked")
        //    console.log("Click Event Destructured",ClickDestructured.length)
            const project = await prisma.project.findUnique({
                where: {apiKey}
            })
            // const projectid = await prisma.FrustrationEvent.findUnique({
            //     where:{project}
            // })
           if(!project){
                    res.status(201).send("Invalid Key")
                   }

                   if(apiKey===project.apiKey){
                    console.log("API Validated")
                   }else{
                    console.log("API is Incorrect")
                   }
         
              
                    const createevent = await prisma.FrustrationEvent.create({
                        data:{
                        projectId: project.id,
                        userId: userId || null,
                        sessionId,
                        url,
                        elementSelector,
                        eventType,
                        message,
                        timestamp: timestamp ? new Date(timestamp) : new Date(),
                        deviceInfo: deviceInfo || {},
                        status: 'Detected',
                        recoveryEmailContent:intialSnap,
                        slackNotificationId:initialWidth,
                        jiraTicketId:initialHeight,
                       

                        }

                      

                    })

                    const geturi = await prisma.project.findMany({
                        where:{userId}
                    })

                    console.log(elementSelector)


                    const event =   handlefrustrationevent(createevent)
  
                  
            
        // }

        // const extracted = extractdata();
        res.json({ success: true, data:{event,geturi} });
        return userId
    } catch (err) {
        console.error('Error handling /ingest:', err);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }

});

app.get('/auth/signup',async function(req,res){
    res.render('signup')
})


async function handlefrustrationevent(createevent,geturi){
    console.log("Event Detected",createevent.id)
    if(createevent){
        // Gemini Calling for rage detection
//         const response = await ai.models.generateContent({
//             model:'gemini-2.5-flash',
//             contents:`You are a SAAS debug engineer. A user experienced a ${createevent.eventType} on ${createevent.url} involving 
//             ${createevent.elementSelector}. The Error Mesaage was ${createevent.message}. Based on this data provide a likely root cause
//             and a suggest technical fix so that the team fix it fastly `
//         })

//         const geminiresponse = response.text;
//         console.log("Gemini Response",geminiresponse)
        
   

//     const emaildraft = await ai.models.generateContent({
//         model:'gemini-2.5-flash',
//         contents:`Draft a Polite empatheic email to a user who experienced ${createevent.eventType} on ${createevent.url}.
//         Acknowledge the issue and tell the team is doing their best to fix the issue very fastly and the root cause was ${geminiresponse} and summarize the 
//         response so that user knows what error was too and apolozise with 10% flat discount. User's Name is Sachin Mehta `
//     })
    

//     const emailresponse = emaildraft.text;

//     const mailoptions = {
//     from:process.env.SMTP_USER,
//     to:'sachinmehtavs@gmail.com',
//     subject:`${createevent.message}`,
//     text:`${emailresponse}`
// }

// //send mail

// transporter.sendMail(mailoptions,function(error,info){
//     if(error){
//         console.log("Error Occured while sending mail",error)
//     }else{
//         console.log("Email Sended Successfully",info.response)
//     }
// })

// const res = await web.chat.postMessage({channel:conversationId,text:'Hello From Backend'})
// console.log("Message Sent: ",res.ts)

// const project = await prisma.project.findUnique({
//     where:{
//         id: createevent.projectId
//     }
// })

// const slackwebhookurl = project.slackwebhookurl
// const webhook = new IncomingWebhook(project.slackwebhookurl)

// const slackmessage = await ai.models.generateContent({
//     model:'gemini-2.5-flash',
//     contents:`You are a Slack Notifier Revenue Bot which when user gets any frustration events you directly
//      send message to users slack account and the message format would be like first greetings from AI Revenue Guard then 
//      Tell about what frustration event it is and notify them by adding small message not long`
// })s

// const message = slackmessage.text;

// const slacknotifier = await webhook.send({
//     text:`Helo`
// })
// console.log("Mesaage Send",slacknotifier)
// console.log(webhook)
// console.log(slackwebhookurl)

 }

    
    
}



app.post('/auth/signup',async function(req,res){
    const getdata = req.body;
    const username = getdata.username;
    const email = getdata.email;
    const passowrd = getdata.password;
    const users = await prisma.user.findUnique({
        where:{email}
    })

    const hashedPassword = await bcrypt.hash(passowrd,10);
    

    if(!users){
        const createuser = await prisma.user.create({

            data:{
            username:username,
            email:email,
            passwordHash:hashedPassword

            }
           


        })

        const token = jwt.sign({userId: createuser.id},process.env.JWT_SECRET)
        res.json(token)

        console.log("User Created",createuser.id)
        res.status(200).json({success:true,data:{username,email,passowrd}})


    }else{
        console.log("Please Login")
    }



})

app.post('/auth/login',async function(req,res){
    const {email,password} = req.body;
    const findusers = await prisma.user.findUnique({
        where: {email}
    })
   

    if(findusers){
        const comparepass = await bcrypt.compare(password,findusers.passwordHash)
        if(!comparepass){
            return res.status(401).json({error:"Error Occured"})
        }
        const token = jwt.sign({userId:findusers.id},process.env.JWT_SECRET);
        res.json({token})
        console.log("User Loged In")
    
        
    }else{
        console.log("NOt found")
    }
})


app.get('/stats',async function(req,res){
    const readtoken = req.headers.authorization;
    const splittoken = readtoken.split(' ')
    const gettokenonly  = splittoken[1]
   console.log(gettokenonly)
   console.log("Token length:", gettokenonly.length)
console.log("First char:", gettokenonly[0])
console.log("Last char:", gettokenonly[gettokenonly.length - 1])
//    console.log("Secret is: ",process.env.JWT_SECRET)
   const verifytoken = jwt.verify(gettokenonly,process.env.JWT_SECRET)
   const userId = verifytoken.userId
   console.log(userId)
    
   if(verifytoken){
    const user = await prisma.user.findUnique({
        where:{id: userId}
    })
    const project = await prisma.project.findMany({
        where:{userId}
    })
    const projectId = project.map(p => p.id)
    const findevents = await prisma.frustrationEvent.findMany({
        where:{projectId:  {in: projectId}}
    })
    res.json({findevents,user,project})

    console.log(findevents)
    console.log(user.email)
    return userId
   }else{
    console.log("Error Occured")
   }
    

})

app.post('/create/project',async function(req,res){
     const readtoken = req.headers.authorization;
    const splittoken = readtoken.split(' ')
    const gettokenonly  = splittoken[1]
//    console.log(gettokenonly)
   console.log("Token length:", gettokenonly.length)
console.log("First char:", gettokenonly[0])
console.log("Last char:", gettokenonly[gettokenonly.length - 1])
//    console.log("Secret is: ",process.env.JWT_SECRET)
   const verifytoken = jwt.verify(gettokenonly,process.env.JWT_SECRET)
   const userId = verifytoken.userId
   console.log(userId)
const apiKey = Math.random().toString(36).substring(2);
        console.log(apiKey)
   const getdatapro = req.body;
   const name = getdatapro.name;
    const projects = await prisma.project.findMany({
        where: {userId}
    })
   
    const projectId = projects.map(p => p.id)

 
    if(projects.length < 2){
        
        const createproject = await prisma.project.create({
            data:{
                userId,
                name: name,
                apiKey: apiKey ? apiKey : '',

            }
        })
        res.status(200).json({success:true,data:{name,apiKey,projects}})
        console.log("Project Creeated")
    }else if(projects.length === 2){
        res.status(403).json({success:false,message:'Project limit Reached'})
        console.log("You Have reached your limit of creating project")
    }else{
        res.status(500).json({success:false,message:'Unknown Error Occured'})

        console.log("Dont know whats error")
    }

})


app.post('/slackwebhook',async function(req,res){
    const data = req.body;
    const url = data.Webhookurl;
      const readtoken = req.headers.authorization;
    const splittoken = readtoken.split(' ')
    const gettokenonly  = splittoken[1]
//    console.log(gettokenonly)
   console.log("Token length:", gettokenonly.length)
console.log("First char:", gettokenonly[0])
console.log("Last char:", gettokenonly[gettokenonly.length - 1])
//    console.log("Secret is: ",process.env.JWT_SECRET)
   const verifytoken = jwt.verify(gettokenonly,process.env.JWT_SECRET)
   const userId = verifytoken.userId
   console.log(userId)
   const project = await prisma.project.findFirst({
    where:{userId}

   })
   
    const webhookstore = await prisma.project.update({
        data:{
            slackwebhookurl:url
        },
        where:{id: project.id}
    })

    console.log("Webhook URL Saved Successffully")
const urldb = await prisma.project.findMany({
    where: {id: project.id}
})
console.log("URL: ", data)   





})


app.post('/replay',async function(req,res){
    const {sessionEvents,apiKey,sessionId,mouseEvents,scrollEvents} = req.body;
    const validatedkey = await prisma.project.findUnique({
        where:{apiKey: apiKey}

    })
console.log(sessionEvents)
console.log("Raw sessionEvents:", JSON.stringify(sessionEvents))
const mouseEventDeStructured = sessionEvents.filter(e => e.type==="mousemove")
const scrollEventsDeStructured = sessionEvents.filter(e => e.type==="scrolls")
console.log("Mouse Events Destrutured: ",mouseEventDeStructured.length)
console.log("Scroll Data Destructured: ",scrollEventsDeStructured.length)

    if(apiKey===validatedkey.apiKey){
        console.log("User Validated")
        const storeevents = await prisma.sessionReplay.create({
            data:{
                sessionId,
                projectId:validatedkey.id,
                mouseEvents:mouseEventDeStructured,
                scrollEvents:scrollEventsDeStructured,

                
            }
        })

        res.status(200).json({success:true,data:{sessionId,projectId: validatedkey.id,mouseEvents,scrollEvents}})
    }

})


app.get('/sessions/:projectId',async function(req,res){
    const projectId = parseInt(req.params.projectId);
    const sessions = await prisma.sessionReplay.findMany({
        where:{projectId}
    })
    console.log(sessions)

    res.status(200).json({success:true,data:{sessions}})
})


app.get('/sessions/single/:id',async function(req,res){
    const sessionsId = parseInt(req.params.id);
    console.log(sessionsId)
    const onesessionId = await prisma.sessionReplay.findUnique({
        where:{id:sessionsId}
    })

    console.log(onesessionId)
    const sessionId = onesessionId.sessionId;
    const initialSnapget = await prisma.frustrationEvent.findFirst({
        where:{sessionId,eventType:"rage_clicked"}
    })
    console.log(initialSnapget)

    res.status(200).json({success:true,data:{onesessionId,initialSnapget}})

})


app.post('/rage-event',async function(req,res){
    const {apiKey,clickEvents,sessionId} = req.body;
    const validateKeyAgain = await prisma.project.findUnique({
        where:{apiKey:apiKey}
    })

    console.log("Click Events Here: ",clickEvents)
    if(apiKey===validateKeyAgain.apiKey){
        console.log("User Validatied Again")
       
        const existing = await prisma.frustrationEvent.findFirst({
            where:{sessionId:sessionId}
        })
        // const previousEvents = existing?.geminiAnalysis || []
        // const mergeEvents = [...previousEvents,...clickEvents]

        const storeRageEvent = await prisma.frustrationEvent.updateMany({
            data:{
                geminiAnalysis:clickEvents
            },
            where:{sessionId:sessionId}
        })
        console.log("Events Saved:  ",storeRageEvent)

    }

    res.status(200).json({success:true,data:{projectId: validateKeyAgain.id,clickEvents}})
})


const PORT = process.env.PORT || 3000;


app.listen(PORT, async () => {
     
    console.log('Server Running on Port', PORT);
});
