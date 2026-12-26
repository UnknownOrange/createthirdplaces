import { DataStore} from "/js/shared/lib/places-js-v0-1-2.js";

const presentationSignals = {
  data: {
    update: {
      id: (data)=>{
        return data?.url;
      },
      name: (data)=>{
        return data?.url;
      },
      url: (data)=>{
        if(data){
          return "/"+data.url;
        }
        return "";
      }
    }
  }
};

export const SEARCH_RESULT_STORE = DataStore.createWithInitialState({
  initialState: {
    data:[]
  },
  presentationSignals: presentationSignals,
  storeName: "search-result-store"
})
