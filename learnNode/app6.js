import fs from "fs/promises"
import ask from "readline-sync"

async function makeFile() {
    try{
        let fileName = "cfi.txt";
        let fileContent = "kaif, kamran, maxcccc"
        await fs.writeFile(fileName,fileContent)
    } catch (error){
        console.log(error);
    }
    
}
makeFile();