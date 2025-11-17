import fs from "fs/promises";

async function sayhello() {
    try{
        let folderName = "cfistudents"
    // await fs.mkdir(folderName);
    // console.log("folder bngya");

    await fs.rmdir(folderName);
    } catch(error){
        console.log(error);
    }

    }

    sayhello();