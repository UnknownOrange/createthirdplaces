import {
  DataStore
} from "/test/lib/places-js-min.js"
 
export const MainStore = DataStore.createWithInitialState({
  initialState:{},
  storeName:"main-store",
  presentationSignals:{
    update: {
      runButtonText:(data)=>{

        if(data.mainPageLink){
          return "Run tests for file";
        }
        return "Run all tests";
      }
    }
  }
});

