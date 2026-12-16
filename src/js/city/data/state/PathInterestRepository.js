import {PLACE_STORE} from "/js/city/PlaceUpdater.js";

class PathInterestRepository {

	#pathInterestData;

	constructor(){
		PLACE_STORE.subscribeWithCallback(this.update);
	}

	update(data){
		/*
			//TODO: Update path interest data with relevant information.

				Locations with more entity traffic should get a higher score.

		*/
	}

}

export const PATH_INTEREST_REPOSITORY = new PathInterestRepository();
