import { sendTemplateEmail } from "../src/useFull/sendMail.js"

await sendTemplateEmail("yannickguimenang902@gmail.com","registration","welcome",{username:"Yannick Nguimenang"})


console.log('bien recus')