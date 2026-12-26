import { DataStore} from "/js/shared/lib/places-js-v0-1-2.js";

const presentationSignals = {
  data: {
    update: {
      name: (data)=>{
        return "potato";
      }
    }
  }
};

export const SEARCH_RESULT_STORE = DataStore.createWithInitialState({
  initialState: {},
  presentationSignals: presentationSignals,
  storeName: "search-result-store"
})
