import {readdirSync, writeFileSync} from "fs";

const testFolder = "."

const pages = [];

//Generates a list of HTML files.
const readFiles = (folder)=>{

  console.log(folder);
  readdirSync(folder).forEach(file => {

    if(!file.includes(".")){

      if(folder==="."){
        readFiles(file+"/");
      }else {
        readFiles(folder+file+"/");
      }
    }

    if(file.endsWith(".html")){
      if(folder==="."){
        pages.push(file)
      }
      else {
        pages.push(folder+file);
      }
    }
  });
}

readFiles(".");

let saveStr = `export const PAGE_LIST = ${JSON.stringify(pages)}`;

console.log(saveStr);
writeFileSync('js/unit/search/PageList.js', saveStr);
